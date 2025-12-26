import type { MDXComponents } from 'mdx/types'
import Image, { ImageProps } from 'next/image'

const components: MDXComponents = {
  h1: ({ children }) => <h1 className="text-4xl font-bold mb-4 text-gray-800">{children}</h1>,
  //h2: ({ children }) => <h2 className="text-3xl font-bold mb-3 text-gray-800">{children}</h2>,
  h2: (props) => {
    const { children } = props;
    console.log(props);
    if (typeof props.children === 'string') {
      const text = props.children.trim();
      if (text.startsWith('frontmatter:')) {
        return null;
      }
    }
    return <h2 className="text-3xl font-bold mb-3 text-gray-800">{children}</h2>;
  },
  h3: ({ children }) => <h3 className="text-2xl font-bold mb-2 text-gray-800">{children}</h3>,
  h4: ({ children }) => <h4 className="text-xl font-bold mb-1 text-gray-800">{children}</h4>,
  p: ({ children }) => <p className="mb-4 text-gray-700">{children}</p>,
  ul: ({ children }) => <ul className="list-disc list-inside mb-4 pl-4 space-y-2">{children}</ul>,
  ol: ({ children }) => <ol className="list-decimal list-inside mb-4 pl-4 space-y-2">{children}</ol>,
  li: ({ children }) => <li className="text-gray-700">{children}</li>,
  a: ({ children, ...props }) => <a className="text-blue-500 hover:underline" {...props}>{children}</a>,
  blockquote: ({ children }) => <blockquote className="border-l-4 border-gray-300 pl-4 italic text-gray-600 my-4">{children}</blockquote>,
  code: ({ children }) => <code className="bg-gray-100 text-gray-800 font-mono rounded-md px-2 py-1 text-sm">{children}</code>,
  pre: ({ children }) => <pre className="bg-gray-300 text-white font-mono rounded-md p-4 overflow-x-auto mb-4">{children}</pre>,
  hr: () => <hr className="border-t border-gray-200 my-8" />,
  strong: ({ children }) => <strong className="font-bold">{children}</strong>,
  em: ({ children }) => <em className="italic">{children}</em>,
  img: (props) => (
    <Image
      sizes="100vw"
      width={1}
      height={1}
      style={{ width: '100%', height: 'auto' }}
      {...(props as ImageProps)}
    />
  ),
} satisfies MDXComponents
 
export function useMDXComponents(): MDXComponents {
  return components
}