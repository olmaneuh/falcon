interface UserMessageProps {
  content: string;
}

export function UserMessage({ content }: UserMessageProps) {
  return (
    <div className="flex justify-end">
      <div className="bg-primary text-primary-foreground rounded-lg px-4 py-2 max-w-[80%] ml-auto text-sm">
        {content}
      </div>
    </div>
  );
}
