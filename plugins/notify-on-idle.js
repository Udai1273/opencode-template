const escapeAppleScriptString = (value) =>
  value.replaceAll("\\", "\\\\").replaceAll('"', '\\"')

export const NotifyOnIdlePlugin = async ({ client, $ }) => {
  return {
    event: async ({ event }) => {
      if (event.type !== "session.idle") return

      const sessionID = event.properties.sessionID
      let sessionTitle = sessionID

      try {
        const sessionResponse = await client.session.get({ path: { id: sessionID } })
        const session = sessionResponse?.data ?? sessionResponse
        if (session?.title) sessionTitle = session.title
      } catch {
        // Fall back to the session ID if the title lookup fails.
      }

      const script = `display notification "${escapeAppleScriptString(sessionTitle)}" with title "OpenCode" subtitle "Task finished" sound name "Glass"`
      await $`osascript -e ${script}`
    },
  }
}
