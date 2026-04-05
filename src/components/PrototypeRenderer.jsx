import { useState } from 'react'
import { Home, Search, Plus, Bell, User, ArrowLeft } from 'lucide-react'

const NAV_ICONS = { home: Home, search: Search, plus: Plus, bell: Bell, user: User }

export default function PrototypeRenderer({ prototype }) {
  const [currentScreenId, setCurrentScreenId] = useState(prototype.initialScreen)
  const [history, setHistory] = useState([])

  const accent = prototype.accentColor || '#6366f1'
  const screen = prototype.screens.find(s => s.id === currentScreenId) || prototype.screens[0]

  function navigate(targetId) {
    if (!targetId) return
    const target = prototype.screens.find(s => s.id === targetId)
    if (!target) return
    setHistory(prev => [...prev, currentScreenId])
    setCurrentScreenId(targetId)
  }

  function goBack() {
    const prev = history[history.length - 1]
    if (prev === undefined) return
    setHistory(h => h.slice(0, -1))
    setCurrentScreenId(prev)
  }

  const bottomNav = screen.elements.find(el => el.type === 'bottomnav')
  const contentElements = screen.elements.filter(el => el.type !== 'bottomnav')

  return (
    <div key={currentScreenId} className="screen-enter flex flex-col h-full">
      {/* Screen title bar */}
      <div
        className="flex items-center gap-3 px-4 pt-3 pb-2.5 flex-shrink-0"
        style={{ backgroundColor: `${accent}22` }}
      >
        {history.length > 0 && (
          <button onClick={goBack} className="text-white/60 hover:text-white transition flex-shrink-0">
            <ArrowLeft size={17} />
          </button>
        )}
        <span className="text-white font-semibold text-sm truncate">{screen.title}</span>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3 scrollbar-thin">
        {contentElements.map((el, i) => (
          <Element key={i} element={el} accent={accent} onNavigate={navigate} />
        ))}
      </div>

      {/* Bottom nav */}
      {bottomNav && <BottomNav items={bottomNav.items} accent={accent} />}
    </div>
  )
}

function Element({ element, accent, onNavigate }) {
  switch (element.type) {
    case 'header':
      return (
        <div className="pt-1 pb-1">
          <h2 className="text-white font-bold text-xl leading-tight">{element.text}</h2>
          {element.subtitle && (
            <p className="text-gray-400 text-xs mt-0.5">{element.subtitle}</p>
          )}
        </div>
      )

    case 'card':
      return (
        <div
          className="bg-white/5 border border-white/10 rounded-2xl p-4 space-y-1.5"
          style={{ borderLeftColor: accent, borderLeftWidth: 3 }}
        >
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-white font-semibold text-sm leading-snug">{element.title}</h3>
            {element.badge && (
              <span
                className="text-[10px] px-2 py-0.5 rounded-full text-white font-semibold flex-shrink-0"
                style={{ backgroundColor: accent }}
              >
                {element.badge}
              </span>
            )}
          </div>
          {element.body && (
            <p className="text-gray-400 text-xs leading-relaxed">{element.body}</p>
          )}
        </div>
      )

    case 'button':
      return <AppButton element={element} accent={accent} onNavigate={onNavigate} />

    case 'text':
      return (
        <p className={`text-gray-300 leading-relaxed ${
          element.size === 'sm' ? 'text-xs' :
          element.size === 'lg' ? 'text-base' : 'text-sm'
        }`}>
          {element.content}
        </p>
      )

    case 'list':
      return (
        <ul className="space-y-2">
          {(element.items || []).map((item, i) => (
            <li key={i} className="flex items-start gap-2.5 text-gray-300 text-xs">
              <span
                className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0"
                style={{ backgroundColor: accent }}
              />
              {item}
            </li>
          ))}
        </ul>
      )

    case 'input':
      return (
        <div className="space-y-1">
          {element.label && (
            <label className="text-gray-400 text-xs">{element.label}</label>
          )}
          <div className="bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-gray-500 text-xs">
            {element.placeholder || 'Type here…'}
          </div>
        </div>
      )

    default:
      return null
  }
}

function AppButton({ element, accent, onNavigate }) {
  const base = 'w-full py-2.5 px-4 rounded-2xl text-sm font-semibold transition active:scale-95 cursor-pointer'

  if (element.variant === 'ghost') {
    return (
      <button
        onClick={() => onNavigate(element.action)}
        className={`${base} text-gray-400 hover:text-white hover:bg-white/5`}
      >
        {element.text}
      </button>
    )
  }

  if (element.variant === 'secondary') {
    return (
      <button
        onClick={() => onNavigate(element.action)}
        className={`${base} border hover:bg-white/5`}
        style={{ borderColor: accent, color: accent }}
      >
        {element.text}
      </button>
    )
  }

  return (
    <button
      onClick={() => onNavigate(element.action)}
      className={`${base} text-white hover:opacity-90`}
      style={{ backgroundColor: accent }}
    >
      {element.text}
    </button>
  )
}

function BottomNav({ items, accent }) {
  return (
    <div className="flex items-center justify-around border-t border-white/10 bg-black/40 backdrop-blur-md px-2 py-2 flex-shrink-0">
      {items.map((item, i) => {
        const Icon = NAV_ICONS[item.icon] || Home
        return (
          <button
            key={i}
            className="flex flex-col items-center gap-0.5 px-3 py-1 rounded-lg transition"
            style={item.active ? { color: accent } : { color: '#6b7280' }}
          >
            <Icon size={18} />
            <span className="text-[9px] font-medium">{item.label}</span>
          </button>
        )
      })}
    </div>
  )
}
