import StoryCircle from './StoryCircle'

/* ═══════ STORY ROW — horizontal scroll of circles ═══════ */
export default function StoryRow({ stories, onOpen }) {
  return (
    <div className="hide-scroll" style={{
      display: 'flex', gap: 16, overflowX: 'auto', padding: '0 18px',
      margin: '0 -18px', scrollSnapType: 'x mandatory',
    }}>
      {stories.map((s, i) => (
        <StoryCircle
          key={i}
          emoji={s.emoji}
          title={s.title}
          subtitle={s.subtitle}
          gradient={s.gradient}
          image={s.image}
          seen={s.seen}
          onClick={() => onOpen(i)}
        />
      ))}
    </div>
  )
}
