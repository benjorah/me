const SVG_NAMESPACE = 'http://www.w3.org/2000/svg';

function assemble(node, attributes, children) {
  Object.entries(attributes).forEach(([name, value]) => node.setAttribute(name, value));
  node.append(...children);
  return node;
}

export function element(tag, attributes = {}, ...children) {
  return assemble(document.createElement(tag), attributes, children);
}

export function svgElement(tag, attributes = {}, ...children) {
  return assemble(document.createElementNS(SVG_NAMESPACE, tag), attributes, children);
}
