import ReactMarkdown from 'react-markdown'
import remarkMath from 'remark-math'
import rehypeKatex from 'rehype-katex'
import 'katex/dist/katex.min.css'

type Props = {
  children: string
  inline?: boolean
}

// Zeigt Text mit LaTeX-Formeln an: "Berechne $\sin 30^\circ$"
function MathText({ children, inline = false }: Props) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkMath]}
      rehypePlugins={[rehypeKatex]}
      components={{
        p: ({ children }) => (inline ? <span>{children}</span> : <p className="mb-2 last:mb-0">{children}</p>),
      }}
    >
      {children}
    </ReactMarkdown>
  )
}

export default MathText
