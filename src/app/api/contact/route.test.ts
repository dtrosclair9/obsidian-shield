import { describe, it, expect, vi, beforeEach } from "vitest";

// ---------------------------------------------------------------------------
// Mock the resend module BEFORE importing the route handler.
// This prevents any real HTTP calls and isolates the handler logic.
// ---------------------------------------------------------------------------

const mockSend = vi.fn();

vi.mock("resend", () => {
  class MockResend {
    emails = { send: mockSend };
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    constructor(_apiKey?: string) {}
  }
  return { Resend: MockResend };
});

// Import AFTER the mock is registered
import { POST } from "./route";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function makeRequest(body: unknown): Request {
  return new Request("http://localhost/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe("POST /api/contact", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    process.env.RESEND_API_KEY = "re_test_key";
  });

  it("returns 400 when email is missing", async () => {
    const res = await POST(
      makeRequest({ name: "Jane Smith", message: "Hello there" })
    );
    expect(res.status).toBe(400);
    const json = await res.json();
    expect(json.error).toBeTruthy();
  });

  it("returns 400 when email is empty string", async () => {
    const res = await POST(
      makeRequest({ name: "Jane Smith", email: "", message: "Hello there" })
    );
    expect(res.status).toBe(400);
  });

  it("returns 400 when email has no @ sign", async () => {
    const res = await POST(
      makeRequest({ name: "Jane Smith", email: "notanemail", message: "Hello" })
    );
    expect(res.status).toBe(400);
  });

  it("returns 400 when name is missing", async () => {
    const res = await POST(
      makeRequest({ email: "jane@example.com", message: "Hello there" })
    );
    expect(res.status).toBe(400);
  });

  it("returns 400 when message is missing", async () => {
    const res = await POST(
      makeRequest({ name: "Jane Smith", email: "jane@example.com" })
    );
    expect(res.status).toBe(400);
  });

  it("silently returns 200 when honeypot field is filled (bot trap)", async () => {
    // Honeypot filled — bot should get a 200 but no email is sent
    const res = await POST(
      makeRequest({
        name: "Bot Name",
        email: "bot@spam.com",
        message: "Spam",
        website: "http://spam.example.com",
      })
    );
    expect(res.status).toBe(200);
    expect(mockSend).not.toHaveBeenCalled();
  });

  it("returns 200 and calls Resend.send exactly once on a valid submission", async () => {
    mockSend.mockResolvedValueOnce({ id: "email_123" });

    const res = await POST(
      makeRequest({
        name: "Jane Smith",
        email: "jane@shopname.com",
        company: "Jane's Detail Shop",
        phone: "(555) 000-0000",
        message: "Interested in becoming a dealer.",
      })
    );

    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json.ok).toBe(true);
    expect(mockSend).toHaveBeenCalledTimes(1);

    // Confirm the email was addressed to the testing recipient
    const callArgs = mockSend.mock.calls[0][0] as {
      to: string[];
      replyTo: string;
    };
    expect(callArgs.to).toContain("daynetrosclair@icloud.com");
    expect(callArgs.replyTo).toBe("jane@shopname.com");
  });

  it("returns 500 when Resend throws", async () => {
    mockSend.mockRejectedValueOnce(new Error("Resend API error"));

    const res = await POST(
      makeRequest({
        name: "Jane Smith",
        email: "jane@shopname.com",
        message: "Test message",
      })
    );

    expect(res.status).toBe(500);
    const json = await res.json();
    expect(json.error).toBeTruthy();
  });
});
