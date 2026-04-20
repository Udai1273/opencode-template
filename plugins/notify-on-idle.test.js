import { describe, expect, test } from "bun:test"

import { NotifyOnIdlePlugin } from "./notify-on-idle.js"

describe("NotifyOnIdlePlugin", () => {
  test("uses the session title from SDK response data", async () => {
    let capturedScript = ""

    const plugin = await NotifyOnIdlePlugin({
      client: {
        session: {
          get: async () => ({
            data: {
              title: "Build notifications",
            },
          }),
        },
      },
      $: async (_parts, script) => {
        capturedScript = script
      },
    })

    await plugin.event({
      event: {
        type: "session.idle",
        properties: {
          sessionID: "session-123",
        },
      },
    })

    expect(capturedScript).toContain('display notification "Build notifications"')
    expect(capturedScript).not.toContain("session-123")
  })
})
