import { cloneElement, isValidElement, type ReactNode } from "react"

export function localizeReactNode(
  node: ReactNode,

  translate: (source: string) => string,
): ReactNode {
  if (typeof node === "string") return translate(node)

  if (Array.isArray(node)) {
    return node.map((child) => localizeReactNode(child, translate))
  }

  if (isValidElement<{ children?: ReactNode }>(node)) {
    return cloneElement(node, {
      children: localizeReactNode(node.props.children, translate),
    })
  }

  return node
}
