import { useEffect, useMemo, useRef, useState } from "react";
import {
  Activity, Album, ArrowDownToLine, AudioLines, ChevronDown, Disc3, Heart,
  Home, ListMusic, Maximize2, MoreHorizontal, Music2, Pause, Play, Plus,
  Search, Settings2, SkipBack, SkipForward, SlidersHorizontal, Volume2,
  VolumeX, X, Shuffle, Repeat2, Upload, Radio, Library, Menu
} from "lucide-react";

type Track = { id: number; title: string; artist: string; album: string; duration: string; cover: string; src?: string; liked?: boolean };

const initialTracks: Track[] = [
  { id: 1, title: "Midnight City", artist: "M83", album: "Hurry Up, We're Dreaming", duration: "4:03", cover: "linear-gradient(145deg,#272c36,#090a0d 65%,#8d929c)" },
  { id: 2, title: "The Less I Know The Better", artist: "Tame Impala", album: "Currents", duration: "3:36", cover: "linear-gradient(145deg,#b45e37,#431e2a 58%,#120d16)" },
  { id: 3, title: "After Dark", artist: "Mr.Kitty", album: "Time", duration: "4:17", cover: "linear-gradient(145deg,#4d5665,#171b29 55%,#090a0d)" },
  { id: 4, title: "A Real Hero", artist: "College & Electric Youth", album: "Drive", duration: "4:27", cover: "linear-gradient(145deg,#b7a08a,#6a4b4c 50%,#17151b)" },
  { id: 5, title: "Genesis", artist: "Justice", album: "†", duration: "3:54", cover: "linear-gradient(145deg,#d2d2d2,#656565 48%,#151515)" },
  { id: 6, title: "Resonance", artist: "HOME", album: "Odyssey", duration: "3:32", cover: "linear-gradient(145deg,#d8a6aa,#7e657d 50%,#26253d)" },
];

const navItems = [
  { label: "Overview", icon: Home }, { label: "Discover", icon: Radio },
  { label: "Library", icon: Library }, { label: "Playlists", icon: ListMusic },
];

function Cover({ track, large = false }: { track: Track; large?: boolean }) {
  return <div className={large ? "cover cover-large" : "cover"} style={{ background: track.cover }}>
    <span className="cover-mark">N<span>•</span></span>
    <span className="cover-grain" />
  </div>;
}

export default function App() {
  const [tracks, setTracks] = useState(initialTracks);
  const [current, setCurrent] = useState<Track>(initialTracks[0]);
  const [playing, setPlaying] = useState(false);
  const [section, setSection] = useState("Overview");
  const [query, setQuery] = useState("");
  const [queueOpen, setQueueOpen] = useState(false);
  const [volume, setVolume] = useState(72);
  const [progress, setProgress] = useState(31);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState(false);
  const [localOnly, setLocalOnly] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const visibleTracks = useMemo(() => tracks.filter(t =>
    (section !== "Liked" || t.liked) &&
    (t.title + " " + t.artist + " " + t.album).toLowerCase().includes(query.toLowerCase())
  ), [tracks, section, query]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = volume / 100;
    if (current.src) {
      audio.src = current.src;
      if (playing) void audio.play().catch(() => setPlaying(false));
    } else {
      audio.removeAttribute("src");
      audio.load();
    }
  }, [current, volume]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !current.src) return;
    if (playing) void audio.play().catch(() => setPlaying(false));
    else audio.pause();
  }, [playing, current]);

  function toggleLike(id: number) {
    setTracks(prev => prev.map(t => t.id === id ? { ...t, liked: !t.liked } : t));
    if (current.id === id) setCurrent(prev => ({ ...prev, liked: !prev.liked }));
  }
  function playTrack(track: Track) { setCurrent(track); setPlaying(Boolean(track.src)); }
  function nextTrack() {
    const idx = tracks.findIndex(t => t.id === current.id);
    const next = shuffle ? tracks[Math.floor(Math.random() * tracks.length)] : tracks[(idx + 1) % tracks.length];
    if (next) playTrack(next);
  }
  function importFiles(files: FileList | null) {
    if (!files) return;
    const added = Array.from(files).filter(f => f.type.startsWith("audio/")).map((file, i) => ({
      id: Date.now() + i, title: file.name.replace(/\.[^.]+$/, ""), artist: "Local file",
      album: "On this device", duration: "--:--",
      cover: "linear-gradient(145deg,#454545,#101010)", src: URL.createObjectURL(file),
    }));
    if (added.length) { setTracks(prev => [...added, ...prev]); setLocalOnly(true); setSection("Library"); playTrack(added[0]); }
  }

  return <div className="app-shell">
    <audio ref={audioRef} onTimeUpdate={e => { const a = e.currentTarget; if (a.duration) setProgress(a.currentTime / a.duration * 100); }} onEnded={nextTrack} />
    <aside className="sidebar">
      <div className="brand"><div className="brand-symbol">N<span>•</span></div><div><b>NOIR</b><small>LISTEN IN THE DARK</small></div></div>
      <div className="side-label">WORKSPACE</div>
      <nav>{navItems.map(item => <button key={item.label} className={section === item.label ? "nav-item active" : "nav-item"} onClick={() => setSection(item.label)}><item.icon size={17}/><span>{item.label}</span>{item.label === "Library" && <span className="nav-count">{tracks.length}</span>}</button>)}</nav>
      <div className="side-label side-label-spaced">YOUR COLLECTION</div>
      <button className={section === "Liked" ? "nav-item active" : "nav-item"} onClick={() => setSection("Liked")}><Heart size={17}/><span>Liked tracks</span></button>
      <button className="nav-item" onClick={() => setQueueOpen(true)}><ListMusic size={17}/><span>Up next</span></button>
      <div className="sidebar-bottom">
        <div className="storage-card"><div className="storage-icon"><Disc3 size={18}/></div><div><b>YOUR SOUND. YOUR RULES.</b><p>Bring your own music into NOIR.</p></div><button onClick={() => fileRef.current?.click()} aria-label="Import music"><Plus size={17}/></button></div>
        <button className="nav-item" onClick={() => setSection("Settings")}><Settings2 size={17}/><span>Settings</span></button>
        <div className="profile"><div className="avatar">N</div><div><b>LOCAL LISTENER</b><small>PERSONAL LIBRARY</small></div><MoreHorizontal size={18}/></div>
      </div>
    </aside>

    <main className="main-panel">
      <header className="topbar">
        <div className="breadcrumbs"><span>NOIR</span><span className="slash">/</span><b>{section.toUpperCase()}</b></div>
        <div className="top-actions"><div className="searchbox"><Search size={16}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search your music..." /><kbd>⌘ K</kbd></div><button className="icon-button" onClick={() => setQueueOpen(v => !v)} aria-label="Toggle queue"><ListMusic size={18}/></button><button className="icon-button" aria-label="More options"><MoreHorizontal size={19}/></button></div>
      </header>

      <div className="content">
        <section className="hero">
          <div className="hero-copy"><div className="eyebrow"><span className="live-dot"/> YOUR PERSONAL SOUND SYSTEM <span className="eyebrow-line"/></div><h1>Music, without<br/><em>the noise.</em></h1><p>A quieter place for the music that moves you.<br/>Your library. Your rhythm. Your rules.</p><div className="hero-actions"><button className="primary-button" onClick={() => playTrack(visibleTracks[0] || tracks[0])}><Play size={15} fill="currentColor"/> PLAY YOUR LIBRARY</button><button className="text-button" onClick={() => fileRef.current?.click()}><Upload size={15}/> IMPORT MUSIC</button></div></div>
          <div className="hero-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="hero-disc"><div className="disc-grooves"/><div className="disc-center">N<span>•</span></div></div><div className="art-caption"><span>FIG. 001</span><span>FORM FOLLOWS FEELING</span></div></div>
          <div className="hero-index">001 <span>/</span> 004</div>
        </section>

        <div className="section-heading"><div><div className="eyebrow muted">CURATED FOR YOU</div><h2>{section === "Liked" ? "Your favourites" : section === "Library" ? "Your library" : section === "Settings" ? "Preferences" : "In rotation"}<span className="heading-period">.</span></h2></div><div className="section-tools"><span>{visibleTracks.length.toString().padStart(2,"0")} TRACKS</span><button className="filter-button"><SlidersHorizontal size={15}/> FILTER</button></div></div>

        {section === "Settings" ? <div className="settings-panel"><h3>Playback & library</h3><p>NOIR is currently running as a local-library prototype.</p><div className="setting-row"><div><b>Local audio library</b><small>Import audio files stored on this device.</small></div><button className="outline-button" onClick={() => fileRef.current?.click()}>IMPORT FILES</button></div><div className="setting-row"><div><b>Shuffle playback</b><small>Play tracks in a random order.</small></div><button className={shuffle ? "toggle on" : "toggle"} onClick={() => setShuffle(v => !v)}><span/></button></div><div className="setting-row"><div><b>Repeat</b><small>Keep the current listening session going.</small></div><button className={repeat ? "toggle on" : "toggle"} onClick={() => setRepeat(v => !v)}><span/></button></div></div> :
        <div className="track-table"><div className="table-head"><span>#</span><span>TRACK</span><span>ALBUM</span><span>TIME</span><span/></div>
          {visibleTracks.map((track, i) => <div key={track.id} className={current.id === track.id ? "track-row current" : "track-row"} onDoubleClick={() => playTrack(track)}>
            <span className="track-number">{current.id === track.id && playing ? <AudioLines size={15}/> : String(i+1).padStart(2,"0")}</span>
            <div className="track-info"><Cover track={track}/><div><b>{track.title}</b><small>{track.artist}</small></div></div>
            <span className="album-name">{track.album}</span><span className="duration">{track.duration}</span>
            <div className="track-actions"><button onClick={() => toggleLike(track.id)} className={track.liked ? "liked" : ""} aria-label="Like track"><Heart size={16} fill={track.liked ? "currentColor" : "none"}/></button><button aria-label="More track options"><MoreHorizontal size={17}/></button></div>
          </div>)}
          {visibleTracks.length === 0 && <div className="empty-state"><Music2 size={26}/><b>Nothing here yet.</b><span>Try another search or import some music.</span></div>}
        </div>}
        <div className="bottom-note"><span>NOIR / DESIGNED FOR DEEP LISTENING</span><span>{localOnly ? "LOCAL FILES ADDED" : "LOCAL DEMO LIBRARY"} <span className="note-dot"/> WINDOWS 10 / 11</span></div>
      </div>
    </main>

    <aside className={queueOpen ? "queue-panel open" : "queue-panel"}>
      <div className="queue-head"><div><span className="eyebrow muted">YOUR SESSION</span><h3>Up next<span className="heading-period">.</span></h3></div><button className="icon-button" onClick={() => setQueueOpen(false)}><X size={18}/></button></div>
      <div className="now-playing-card"><Cover track={current} large/><div><small>NOW PLAYING</small><b>{current.title}</b><span>{current.artist}</span></div><AudioLines size={18}/></div>
      <div className="queue-label">NEXT IN LINE <span>{tracks.length.toString().padStart(2,"0")}</span></div>
      {tracks.filter(t => t.id !== current.id).slice(0,6).map((t,i) => <button className="queue-row" key={t.id} onClick={() => playTrack(t)}><span>{String(i+1).padStart(2,"0")}</span><Cover track={t}/><div><b>{t.title}</b><small>{t.artist}</small></div><span className="duration">{t.duration}</span></button>)}
      <div className="queue-footer"><button onClick={() => setQueueOpen(false)}>CLOSE QUEUE <ChevronDown size={14}/></button></div>
    </aside>

    <footer className="player-bar">
      <div className="player-track"><Cover track={current}/><div><b>{current.title}</b><small>{current.artist}</small></div><button className={current.liked ? "liked" : ""} onClick={() => toggleLike(current.id)} aria-label="Like current track"><Heart size={17} fill={current.liked ? "currentColor" : "none"}/></button></div>
      <div className="player-center"><div className="transport"><button className={shuffle ? "control active-control" : "control"} onClick={() => setShuffle(v => !v)} aria-label="Shuffle"><Shuffle size={16}/></button><button className="control" onClick={() => { const idx = tracks.findIndex(t=>t.id===current.id); playTrack(tracks[(idx-1+tracks.length)%tracks.length]); }} aria-label="Previous"><SkipBack size={18} fill="currentColor"/></button><button className="play-button" onClick={() => setPlaying(v => !v)} aria-label={playing ? "Pause" : "Play"}>{playing ? <Pause size={18} fill="currentColor"/> : <Play size={18} fill="currentColor"/>}</button><button className="control" onClick={nextTrack} aria-label="Next"><SkipForward size={18} fill="currentColor"/></button><button className={repeat ? "control active-control" : "control"} onClick={() => setRepeat(v => !v)} aria-label="Repeat"><Repeat2 size={16}/></button></div><div className="progress-row"><span>{current.src && audioRef.current ? formatTime(audioRef.current.currentTime) : "1:12"}</span><input aria-label="Playback position" type="range" min="0" max="100" value={progress} onChange={e => { const p = Number(e.target.value); setProgress(p); if (audioRef.current?.duration) audioRef.current.currentTime = p / 100 * audioRef.current.duration; }}/><span>{current.duration}</span></div></div>
      <div className="player-right"><button className="control" onClick={() => setQueueOpen(v=>!v)}><ListMusic size={17}/></button><button className="control"><AudioLines size={17}/></button><Volume2 size={17}/><input aria-label="Volume" className="volume-range" type="range" min="0" max="100" value={volume} onChange={e=>setVolume(Number(e.target.value))}/><button className="control"><Maximize2 size={16}/></button></div>
    </footer>
    <input ref={fileRef} hidden type="file" accept="audio/*" multiple onChange={e => importFiles(e.target.files)}/>
  </div>;
}

function formatTime(seconds: number) { return Number.isFinite(seconds) ? Math.floor(seconds/60)+":"+String(Math.floor(seconds%60)).padStart(2,"0") : "0:00"; }
