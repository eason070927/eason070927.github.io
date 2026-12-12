const theme = document.querySelector('#theme')
const system = matchMedia('(prefers-color-scheme: dark)')
const root = document.documentElement

function showTheme() {
  const dark = root.dataset.theme ? root.dataset.theme === 'dark' : system.matches
  theme.classList.toggle('dark', dark)
  theme.ariaLabel = dark ? 'Switch to light mode' : 'Switch to dark mode'
}
theme.hidden = false
showTheme()
system.addEventListener('change', showTheme)
theme.onclick = () => {
  root.dataset.theme = theme.classList.contains('dark') ? 'light' : 'dark'
  try { localStorage.setItem('yz-theme', root.dataset.theme) } catch {}
  showTheme()
}

if (document.querySelector('#completed-projects article')) {
  document.querySelector('#projects').hidden = false
  document.querySelector('nav a[href="#projects"]').hidden = false
}

const menu = document.querySelector('#menu')
const narrow = matchMedia('(max-width:720px)')
function setMenu(open) {
  menu.hidden = !narrow.matches
  menu.ariaExpanded = String(open)
}
setMenu(false)
narrow.onchange = () => setMenu(false)
menu.onclick = () => setMenu(menu.ariaExpanded !== 'true')
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false)
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.ariaExpanded === 'true') {
    setMenu(false)
    menu.focus()
  }
})
document.addEventListener('focusin', event => {
  if (!event.target.closest('header')) setMenu(false)
})

const links = [...document.querySelectorAll('nav a:not([hidden])')]
function updateNavigation() {
  let active = links[0]
  for (const link of links) {
    if (document.querySelector(link.hash).getBoundingClientRect().top <= 110) active = link
  }
  if (scrollY + innerHeight >= root.scrollHeight - 2) {
    active = links.find(link => link.hash === location.hash &&
      document.querySelector(link.hash).getBoundingClientRect().top >= 60) || links.at(-1)
  }
  for (const link of links) {
    if (active === link) link.setAttribute('aria-current','location')
    else link.removeAttribute('aria-current')
  }
}
for (const event of ['load','scroll','resize','hashchange']) {
  addEventListener(event, updateNavigation, {passive:true})
}

const topics = document.querySelectorAll('.branches button')
const answers = document.querySelectorAll('.answers article')
function selectTopic(index) {
  topics.forEach((topic,i) => {
    topic.setAttribute('aria-pressed', String(i === index))
    answers[i].hidden = i !== index
  })
}
topics.forEach((button,i) => button.onclick = () => selectTopic(i))
selectTopic(1)
document.querySelector('.map').classList.add('ready')
