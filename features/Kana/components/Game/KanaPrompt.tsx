interface KanaPromptProps {
  parts: string[];
  isReverse: boolean;
}

// Keep digraphs like ぴょ together, but separate independent tiles like ぴ + よ.
// CSS spacing preserves the original string when copied.
export default function KanaPrompt({ parts, isReverse }: KanaPromptProps) {
  if (isReverse) return parts.join('');

  return (
    <span
      lang='ja'
      className='inline-flex flex-wrap justify-center gap-x-[0.15em]'
    >
      {parts.map((part, index) => (
        <span className='whitespace-nowrap' key={index}>
          {part}
        </span>
      ))}
    </span>
  );
}
