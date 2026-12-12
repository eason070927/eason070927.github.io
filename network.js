// Each column is a layer. Draw the lines first so the neurons sit above them.
const network = document.querySelector('#network')
const canvas = network.querySelector('svg')
const caption = document.querySelector('output')
const pause = document.querySelector('#pause')
const labels = ['x', 'h¹', 'h²', 'h³', 'ŷ']
const descriptions = ['Input · raw features', 'Hidden 1 · combine inputs',
  'Hidden 2 · learn patterns', 'Hidden 3 · refine features', 'Output · prediction']

function draw(tag, attributes) {
  const element = document.createElementNS('http://www.w3.org/2000/svg',tag)
  for (const [key,value] of Object.entries(attributes)) element.setAttribute(key,value)
  canvas.append(element)
  return element
}
const layers = [5,8,10,7,3].map((count,i) =>
  Array.from({length:count}, (_,j) => ({
    x: 38 + i*106, y: 164 + (j-(count-1)/2)*32, layer:i
  }))
)
const edges = []
for (let i=0; i<layers.length-1; i++) {
  for (const from of layers[i]) {
    for (const to of layers[i+1]) {
      const line = draw('line',{x1:from.x,y1:from.y,x2:to.x,y2:to.y,class:'edge'})
      edges.push({from,to,line})
    }
  }
}
const nodes = layers.flat()
for (const [index,node] of nodes.entries()) {
  node.filled = index%3 !== 1
  node.dot = draw('circle',{cx:node.x,cy:node.y,r:5.7,class:'node'})
}

// Hover traces one neuron. Selecting a column keeps its connections visible.
let selected = -1
let lastTarget
function highlight(layer, target) {
  if (target && target === lastTarget) return
  lastTarget = target
  caption.textContent = descriptions[layer] || 'Feedforward neural network'
  for (const {from,to,line} of edges) {
    const connected = target ? from === target || to === target :
      from.layer === layer || to.layer === layer
    line.setAttribute('class',layer < 0 ? 'edge' : connected ? 'edge hot' : 'edge dim')
  }
  for (const node of nodes) {
    const active = layer < 0 ? node.filled : target ? target === node : layer === node.layer
    node.dot.classList.toggle('active',active)
    node.dot.setAttribute('r',active && layer >= 0 ? 8 : 5.7)
  }
}
const controls = layers.map((layer,i) => {
  const button = document.createElement('button')
  button.style.left = layer[0].x/5 + '%'
  button.textContent = labels[i]
  button.ariaLabel = descriptions[i]
  button.setAttribute('aria-pressed','false')
  button.onclick = () => {
    selected = selected === i ? -1 : i
    controls.forEach((item,j) => item.setAttribute('aria-pressed',String(j === selected)))
    highlight(selected)
  }
  button.onfocus = () => highlight(i)
  button.onblur = () => highlight(selected)
  network.append(button)
  return button
})
network.onpointermove = event => {
  if (event.pointerType === 'touch' || selected >= 0) return
  const bounds = canvas.getBoundingClientRect()
  const x = (event.clientX-bounds.left)*500/bounds.width
  const y = (event.clientY-bounds.top)*360/bounds.height
  const nearest = nodes.reduce((a,b) =>
    Math.hypot(a.x-x,a.y-y) < Math.hypot(b.x-x,b.y-y) ? a : b)
  highlight(nearest.layer,nearest)
}
network.onpointerleave = () => highlight(selected)
highlight(-1)
network.parentElement.hidden = false

// Three signals travel along actual edges. Only the signal coordinates change per frame.
const paths = [[0,3,1,4,1],[3,1,6,2,0],[4,6,4,5,2]]
const signals = paths.map(() => draw('circle',{class:'signal',r:3.8}))
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
let paused = reduced.matches
let visible = false
let frame, previous = 0, elapsed = 0
function animate(now) {
  frame = requestAnimationFrame(animate)
  if (now-previous < 32) return
  elapsed += Math.min(now-previous,60)
  previous = now
  signals.forEach((signal,i) => {
    const position = (elapsed/1250 + i*1.4)%4
    const k = Math.floor(position)
    const start = layers[k][paths[i][k]]
    const end = layers[k+1][paths[i][k+1]]
    signal.setAttribute('cx', start.x+(end.x-start.x)*(position-k))
    signal.setAttribute('cy', start.y+(end.y-start.y)*(position-k))
  })
}
function syncAnimation() {
  cancelAnimationFrame(frame)
  pause.textContent = paused ? '▶' : 'Ⅱ'
  pause.ariaLabel = paused ? 'Play signals' : 'Pause signals'
  for (const signal of signals) signal.style.display = paused ? 'none' : ''
  if (!paused && visible && !document.hidden) frame = requestAnimationFrame(animate)
}
pause.onclick = () => { paused = !paused; syncAnimation() }
reduced.onchange = () => { paused = reduced.matches; syncAnimation() }
document.addEventListener('visibilitychange',syncAnimation)
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting
  syncAnimation()
}).observe(canvas)
