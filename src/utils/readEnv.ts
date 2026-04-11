export default async function readEnv(file: File): Promise<[Record<string, string> | null, string | null]> {
    const secretMap: Record<string, string> = {};
    const contents = await file.text();
    const parts = contents.split("\n");

    for (let part of parts) {
        const pair = part.split("=");
        secretMap[pair[0]] = pair[1];

        // Check for missing secrets
        if (pair[0] === "CLIENT_ID" || pair[0] === "TENANT_ID" || pair[0] === "CLIENT_SECRET") {
            localStorage.setItem(pair[0], pair[1]);
            continue;
        }

        return [null, "One of the secrets is missing. Upload the correct file."]
    }

    return [secretMap, null];
}