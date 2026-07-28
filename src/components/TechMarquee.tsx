const TECH = [
  'React', 'TypeScript', 'JavaScript (ES6+)', 'Redux Toolkit', 'Tailwind CSS',
  'Vite', 'REST APIs', 'Axios', 'Git/GitHub', 'Java', 'SQL', 'AWS Amplify',
]

export default function TechMarquee() {
  const track = [...TECH, ...TECH]
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {track.map((item, i) => (
          <span className="marquee-item" key={`${item}-${i}`}>{item}</span>
        ))}
      </div>
    </div>
  )
}
