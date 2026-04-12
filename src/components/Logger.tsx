type Message = {
    severity: string,
    color: string,
    message: string
}

export default function Logger() {


    const messages: Message[] = [
        {
            severity: "Warning",
            color: "text-amber-500",
            message: "License not found for given user",
        },
        {
            severity: "Success",
            color: "text-green-500",
            message: "License removed for given user",
        },
        {
            severity: "Success",
            color: "text-green-500",
            message: "License removed for given user",
        },
        {
            severity: "Error",
            color: "text-red-500",
            message: "Something went terribly wrong...",
        },
    ]
  
  return (
    <section className="border">
        <div className="bg-gray-200 p-1">
            Logger
        </div>
        <div className="w-full px-1 py-2">
            { messages.map((m, i) => (
                <p key={i}>
                    <span className={`font-bold ${m.color}`}>[{m.severity}]{" "}</span>
                    { m.message }
                </p>
            )) }
        </div>
    </section>
  )
}
