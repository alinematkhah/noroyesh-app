import { useEffect, useState } from 'react';
import { getRouteApi } from '@tanstack/react-router';
import { ArrowLeft, Bell, Check, ChevronLeft, Clock3, Flame, Gamepad2, Gift, Globe, Heart, HelpCircle, History, Instagram, Leaf, Medal, MessageCircle, Puzzle, Send, ShieldCheck, Sparkles, Star, Trophy, UserRound, Zap } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import trophy from '@/assets/noroyesh-trophy.asset.json';
import puzzle from '@/assets/noroyesh-puzzle.asset.json';
import { isSolved, shuffleTiles, swapTiles } from './puzzle';

const route = getRouteApi('/');
const fa = (value: number) => value.toLocaleString('fa-IR');
const navItems = [{ id: 'games', title: 'بازی‌ها', icon: Gamepad2 }, { id: 'challenges', title: 'چالش‌ها', icon: Zap }, { id: 'participation', title: 'مشارکت', icon: Heart }, { id: 'league', title: 'لیگ', icon: Trophy }, { id: 'profile', title: 'پروفایل', icon: UserRound }];
const initialVotes = [126, 98, 76];
const charities = ['حمایت از کودکان', 'کمک به حیوانات', 'حفاظت از محیط زیست'];

export function Noroyesh() {
  const search = route.useSearch();
  const navigate = route.useNavigate();
  const tab = navItems.some(item => item.id === search.tab) ? search.tab! : 'games';
  const [ready, setReady] = useState(false);
  const [modal, setModal] = useState('');
  const [vote, setVote] = useState<number | null>(null);
  const [game, setGame] = useState<'list' | 'intro' | 'preview' | 'playing' | 'won'>('list');
  const [tiles, setTiles] = useState<number[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [seconds, setSeconds] = useState(0);
  const [moves, setMoves] = useState(0);
  const [countdown, setCountdown] = useState(5);
  const [name, setName] = useState('');
  const [profileDone, setProfileDone] = useState(false);
  const [history, setHistory] = useState<{seconds: number; moves: number}[]>([]);
  useEffect(() => { setReady(true); }, []);
  useEffect(() => {
    if (game !== 'preview' && game !== 'playing') return;
    const id = window.setInterval(() => {
      if (game === 'preview') setCountdown(value => value - 1);
      else setSeconds(value => value + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [game]);
  useEffect(() => {
    if (game === 'preview' && countdown <= 0) { setTiles(shuffleTiles()); setGame('playing'); }
  }, [countdown, game]);
  const changeTab = (next: string) => { void navigate({ search: { tab: next } }); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const start = () => { setSeconds(0); setMoves(0); setSelected(null); setCountdown(5); setGame('preview'); };
  const tileClick = (index: number) => {
    if (selected === null) { setSelected(index); return; }
    if (selected === index) { setSelected(null); return; }
    const next = swapTiles(tiles, selected, index); setTiles(next); setSelected(null); setMoves(value => value + 1);
    if (isSolved(next)) { setGame('won'); setHistory(value => [...value, { seconds, moves: moves + 1 }]); }
  };
  const heading = (title: string, sub: string) => <div className="section-heading"><div><h2>{title}</h2><p>{sub}</p></div></div>;
  return <div className="app-shell" data-testid={ready ? 'app-ready' : 'app-loading'}>
    <header className="app-header"><button className="brand" aria-label="صفحه اصلی نورویش" onClick={() => changeTab('games')}><span className="brand-mark"><Sparkles size={25}/></span><span>نورویش<span className="brand-dot">.</span></span></button><div className="header-actions">{tab === 'games' && <span className="header-quota" aria-label="فرصت‌های بازی امروز: ۳ از ۳"><Zap size={15} fill="currentColor"/>۳ از ۳</span>}<button className="icon-button" aria-label="اعلان‌ها" onClick={() => setModal('اعلان‌ها')}><Bell size={21}/><i/></button><button className="mini-avatar" aria-label="نمایش پروفایل" onClick={() => changeTab('profile')}><UserRound size={21}/></button></div></header>
    <main className={`app-main tab-${tab}`}>
    {tab === 'games' && <>
      {game === 'list' ? <>
        <button className="reward-banner" onClick={() => changeTab('league')}><img src={trophy.url} alt="جام طلایی و سکه‌های جایزه" fetchPriority="high"/><div className="banner-copy"><span className="banner-eyebrow"><span/> فصل تازه‌ی رقابت</span><h2>بازی کن.<br/>برنده شو.<br/><span>لبخند بساز!</span></h2><p>اینجا هر بازی، یه اتفاق خوبه.</p><span className="banner-cta">کشف جوایز این هفته <ArrowLeft size={16}/></span></div><span className="banner-star">✦</span><span className="banner-dots" aria-hidden="true"><span/><span className="active"/><span/></span></button>
        <div className="section-heading"><div><h2>وقت بازیه! <Gamepad2 size={21}/></h2></div><button className="text-link" onClick={() => setModal('راهنمای بازی')}>راهنمای بازی <HelpCircle size={15}/></button></div>
        <article className="game-card"><div className="game-art"><img src={puzzle.url} alt="قطعات رنگارنگ سه‌بعدی جورچین"/><span className="game-tag"><Flame size={13}/> رقابتی</span><span className="art-spark">✧</span><div className="art-caption">یه تکه تا پیروزی!</div></div><div className="game-card-body"><div className="game-title"><div><h3>جورچین نورویش</h3><p>قطعه‌ها رو کنار هم بچین، رکوردت رو ثبت کن.</p></div><span className="game-icon"><Puzzle size={24}/></span></div><div className="game-meta"><span><Puzzle size={14}/> ۹ قطعه</span><span><Clock3 size={14}/> سریع و هیجان‌انگیز</span><span><Trophy size={14}/> امتیاز لیگ</span></div><button className="primary-button" onClick={() => setGame('intro')}>بزن بریم! <ArrowLeft size={19}/></button></div></article>
        <button className="weekly-card" onClick={() => changeTab('challenges')}><span className="weekly-icon"><Instagram size={26}/></span><div><span className="small-label">چالش این هفته</span><h3>یه لحظه خوب رو به اشتراک بذار!</h3><p>توی چالش اینستاگرامی نورویش همراه شو.</p></div><ChevronLeft size={21}/></button>
        <div className="good-card"><div className="good-heading"><span className="good-icon"><Heart size={22}/></span><div><h3>بازی تو، لبخند یکی دیگه</h3><p>با هم، اتفاق‌های خوب می‌سازیم.</p></div><Leaf size={22}/></div><div className="good-progress"><span/></div><div className="good-footer"><span>در مسیر هدف این هفته</span><button onClick={() => changeTab('participation')}>انتخاب خیریه <ArrowLeft size={14}/></button></div></div>
      </> : <>
        <button className="back-link" onClick={() => { if(game === 'playing' || game === 'preview') setModal('خروج از بازی'); else setGame('list'); }}><ArrowLeft size={17}/> بازگشت به بازی‌ها</button>
        {game === 'intro' && <div className="intro-card"><img src={puzzle.url} alt="جورچین نورویش"/><span className="pill">یک چالش، نه قطعه!</span><h1>حاضری رکورد بزنی؟</h1><p>تصویر رو برای <b>۵ ثانیه</b> ببین و به خاطر بسپار. بعد، دو قطعه رو لمس کن تا جاشون عوض بشه.</p><div className="instruction"><Clock3/><div><strong>هر ثانیه مهمه</strong><p>با نمایش قطعات، زمان‌سنج شروع می‌شه.</p></div></div><div className="instruction"><Trophy/><div><strong>با حرکت کمتر، سریع‌تر حل کن</strong><p>تصویر کامل رو بساز و رکوردت رو ببین.</p></div></div><button className="primary-button" onClick={start}>شروع بازی <Gamepad2 size={20}/></button><small className="demo-inline">این بازی تمرینی است؛ رکورد به لیگ واقعی ارسال نمی‌شود.</small></div>}
        {(game === 'preview' || game === 'playing') && <div className="play-card"><h2>{game === 'preview' ? 'تصویر رو به خاطر بسپار!' : 'تکه‌ها رو کنار هم بچین'}</h2><div className="score-bar"><span><Clock3 size={18}/> زمان <b>{fa(seconds)}</b> ثانیه</span><span><Puzzle size={18}/> حرکت <b>{fa(moves)}</b></span></div>{game === 'preview' ? <><img className="puzzle-preview" src={puzzle.url} alt="پیش‌نمایش تصویر کامل"/><p className="countdown" role="status">شروع بازی تا {fa(Math.max(0,countdown))} ثانیه</p></> : <><div className="puzzle-board" dir="ltr">{tiles.map((tile,index) => <button key={index} aria-label={`قطعه ${fa(tile + 1)}`} aria-pressed={selected === index} className={selected === index ? 'tile selected' : 'tile'} onClick={() => tileClick(index)} style={{ backgroundImage: `url(${puzzle.url})`, backgroundPosition: `${(tile % 3) * 50}% ${Math.floor(tile / 3) * 50}%` }}/>)}</div><p className="muted-text">دو قطعه رو لمس کن تا با هم جابه‌جا بشن.</p></>}<button className="secondary-button" onClick={() => setModal('خروج از بازی')}>خروج از بازی</button></div>}
        {game === 'won' && <div className="win-card"><img src={trophy.url} alt="جام پیروزی"/><span className="pill">عالی بود!</span><h1>یه جورچین، یه پیروزی! 🎉</h1><p>تو تونستی همه تکه‌ها رو کنار هم بذاری.</p><div className="score-bar"><span>زمان <b>{fa(seconds)}</b> ثانیه</span><span><b>{fa(moves)}</b> حرکت</span></div><h3>کنار هم، کامل‌تریم</h3><p>مثل قطعات این پازل، هر کدوم از ما می‌تونیم بخشی از یک اتفاق خوب باشیم.</p><button className="primary-button" onClick={() => setGame('list')}>بازگشت به بازی‌ها <ArrowLeft size={18}/></button></div>}
      </>}
    </>}
    {tab === 'challenges' && <>
      {heading('چالش‌ها', '')}
      <div className="challenge-feature"><span className="pill"><Instagram size={15}/> چالش ویژه هفته</span><h1>لبخندت رو<br/>به اشتراک بذار!</h1><p>یک عکس از یه لحظه خوب منتشر کن و دوستات رو به چالش دعوت کن.</p><a className="primary-button" href="https://www.instagram.com/" target="_blank" rel="noreferrer">رفتن به اینستاگرام <ArrowLeft size={18}/></a><small>لینک صفحه نورویش پس از تأیید شما جایگزین می‌شود.</small><Instagram className="feature-instagram" size={100}/></div>
      <button className="participation-link" onClick={() => changeTab('participation')}><Heart size={19}/> نظرسنجی انتخاب خیریه در مشارکت <ChevronLeft size={17}/></button>
    </>}
    {tab === 'participation' && <>
      {heading('مشارکت اجتماعی', '')}
      <div className="impact-summary"><div className="good-heading"><span className="good-icon"><Heart size={22}/></span><h3>اثر همراهی ما</h3><span className="pill green">پیش‌نمایش</span></div><div className="impact-totals"><div><span>مجموع کمک به خیریه‌ها</span><strong>— <small>تومان</small></strong></div><div><span>هزینه‌های انجام‌شده</span><strong>— <small>تومان</small></strong></div></div><p>مبلغ کمک‌ها و هزینه‌ها پس از ثبت گزارش‌های واقعی نمایش داده می‌شود.</p></div>
      <div className="section-heading"><div><h2>انتخاب خوب با توئه <Heart size={20}/></h2><p>نظرسنجی نمایشی برای کمک این هفته</p></div><span className="pill green">فعال</span></div>
      <div className="poll-card"><span className="small-label">همه ما بخشی از این انتخابیم</span><h3>این هفته به کدوم هدف کمک کنیم؟</h3><p>فقط یک گزینه رو انتخاب کن.</p>{charities.map((charity,index) => { const count = (initialVotes[index] ?? 0) + (vote === index ? 1 : 0); const pct = Math.round(count / (vote === null ? 300 : 301) * 100); return <button key={charity} disabled={vote !== null} className={`poll-option ${vote === index ? 'chosen' : ''}`} onClick={() => setVote(index)}>{vote !== null && <span className="poll-fill" style={{width:`${pct}%`}}/>}<span className="poll-option-label">{index === 0 ? <Heart size={18}/> : index === 1 ? <Star size={18}/> : <Leaf size={18}/>} {charity}</span><span>{vote === null ? <span className="radio-circle"/> : <>{fa(pct)}٪ {vote === index && <Check size={15}/>}</>}</span></button>; })}<div className="poll-bottom"><span><UserRound size={14}/> ۳۰۰ رأی نمونه</span><span>{vote === null ? 'صدای تو مهمه' : 'انتخاب نمایشی شما ثبت شد ✓'}</span></div></div>
      <div className="good-card"><div className="good-heading"><Heart/><div><h3>چطور کمک می‌کنیم؟</h3><p>سرگرمی، با یک هدف بزرگ‌تر</p></div></div><p className="muted-text">نورویش بازی و تبلیغات رو کنار هم قرار می‌ده تا هم فرصتی برای جایزه باشه، هم راهی برای همراهی با خیریه‌ها. جزئیات اجرای کمک‌ها در نسخه نهایی اعلام می‌شه.</p></div>
    </>}
    {tab === 'league' && <>
      <button className="league-ticker" onClick={() => setModal('جوایز و شرایط لیگ')}><Gift size={17}/><span>جوایز و شرایط لیگ این هفته</span><ChevronLeft size={16}/></button>
      {heading('لیگ نورویشی‌ها', '')}
      <div className="periods">{['هفتگی','ماهانه','کل'].map((period,index) => <button key={period} className={(search.period ?? 'weekly') === ['weekly','monthly','all'][index] ? 'active' : ''} onClick={() => void navigate({ search: {tab:'league', period: ['weekly','monthly','all'][index] ?? 'weekly'} })}>{period}</button>)}</div>
      <div className="podium">{[{name:'سارا',rank:2,time:31},{name:'محمد',rank:1,time:26},{name:'نگار',rank:3,time:34}].map(person => <div key={person.rank} className={`podium-person rank-${person.rank}`}><span className="podium-medal">{person.rank === 1 ? '👑' : <Medal size={23}/>}</span><span className="podium-avatar">{person.name.slice(0,1)}</span><strong>{person.name}</strong><small>{fa(person.time + (search.period === 'all' ? -7 : search.period === 'monthly' ? -3 : 0))} ثانیه</small><div className="podium-base">{fa(person.rank)}</div></div>)}</div>
      <div className="ranking-card"><div className="ranking-label"><span>بازیکن</span><span>زمان / حرکت</span></div>{['علی رضایی','مریم احمدی','امیر حسینی','مهسا کریمی','رضا محمدی','دوست نورویشی'].map((person,index) => <div className={`ranking-row ${index === 5 ? 'my-row' : ''}`} key={person}><span className="rank-number">{fa(index + 4)}</span><span className="rank-avatar">{person.slice(0,1)}</span><strong>{index === 5 ? name || person : person}{index === 5 && <small>شما</small>}</strong><div><b>{fa(37 + index * 3)} ثانیه</b><small>{fa(12 + index)} حرکت</small></div></div>)}<div className="my-rank"><span>رتبه نمونه شما <b>۹</b></span><span>بهترین زمان <b>۵۲ ثانیه</b></span></div></div><p className="demo-inline">تمام نام‌ها و رکوردهای این جدول نمونه طراحی هستند.</p>
    </>}
    {tab === 'profile' && <>
      <div className="profile-card"><div className="profile-identity"><span className="profile-avatar"><UserRound size={36}/></span><div><h2>{name || 'دوست نورویشی'}</h2><span className="pill">پروفایل نمایشی</span></div></div><div className="profile-stats"><div><strong>{fa(history.length)}</strong><span>بازی تمرینی</span></div><div><strong>{vote === null ? '۰' : '۱'}</strong><span>انتخاب خوب</span></div><div><strong>—</strong><span>رتبه واقعی</span></div></div></div>
      <button className="complete-profile" onClick={() => setModal('تکمیل پروفایل')}><span className="game-icon"><ShieldCheck size={24}/></span><div><strong>تکمیل پروفایل</strong><p>یک قدم تا آماده شدن برای جایزه</p></div><span className="pill">{profileDone ? 'تکمیل ✓' : 'ناقص'}</span><ChevronLeft size={18}/></button>
      <div className="profile-menu">{[{title:'تاریخچه بازی‌های من',icon:History},{title:'درباره نورویش',icon:Sparkles},{title:'قوانین و مقررات',icon:ShieldCheck},{title:'پشتیبانی و تیکت‌ها',icon:MessageCircle}].map(item => <button key={item.title} onClick={() => setModal(item.title)}><span className="menu-icon"><item.icon size={21}/></span><strong>{item.title}</strong><ChevronLeft size={18}/></button>)}</div><button className="secondary-button" onClick={() => setModal('ورود به نورویش')}>ورود به نورویش <UserRound size={18}/></button><div className="social-links" aria-label="شبکه‌های اجتماعی نورویش">{[{title:'اینستاگرام',icon:Instagram},{title:'تلگرام',icon:Send},{title:'وب‌سایت',icon:Globe}].map(item => <button key={item.title} onClick={() => setModal('شبکه‌های اجتماعی')} aria-label={`صفحه رسمی ${item.title}`}><span><item.icon size={24}/></span><small>{item.title}</small></button>)}</div><div className="profile-footer"><Sparkles size={19}/><strong>نورویش</strong><p>بازی کن، لبخند بساز.</p><small>نسخه نمایشی طراحی · ۱.۰</small></div>
    </>}
    <div className="preview-note"><span/> پیش‌نمایش نورویش · اطلاعات و جوایز نمونه‌اند</div>
    </main>
    <nav className="bottom-nav" aria-label="بخش‌های نورویش">{navItems.map(item => <button key={item.id} aria-current={tab === item.id ? 'page' : undefined} className={tab === item.id ? 'nav-item active' : 'nav-item'} onClick={() => changeTab(item.id)}><span><item.icon size={23} strokeWidth={tab === item.id ? 2.5 : 1.8}/></span><strong>{item.title}</strong>{tab === item.id && <i/>}</button>)}</nav>
    <Dialog open={!!modal} onOpenChange={open => { if (!open) setModal(''); }}><DialogContent className="noroyesh-dialog" dir="rtl"><DialogTitle>{modal}</DialogTitle><DialogDescription>نسخه نمایشی طراحی نورویش</DialogDescription>
      {modal === 'تکمیل پروفایل' ? <form className="profile-form" onSubmit={event => {event.preventDefault(); setProfileDone(true); setModal('پروفایل نمایشی تکمیل شد');}}><label>نام و نام خانوادگی<input required value={name} onChange={event => setName(event.target.value)} placeholder="نام شما"/></label><label>شماره تماس<input required type="tel" inputMode="tel" pattern="0[0-9]{10}" placeholder="09123456789" dir="ltr"/></label><label>آیدی اینستاگرام<input required placeholder="@username" dir="ltr"/></label><label>شهر<input required placeholder="شهر شما"/></label><button className="primary-button" type="submit">ذخیره در پیش‌نمایش <Check size={18}/></button><small>اطلاعات فقط تا بستن یا تازه‌کردن این صفحه باقی می‌مانند.</small></form>
      : modal === 'خروج از بازی' ? <><p>از بازی خارج می‌شی؟ پیشرفت این دور از دست می‌ره.</p><button className="primary-button" onClick={() => {setGame('list');setModal('');}}>بله، خروج از بازی</button><button className="secondary-button" onClick={() => setModal('')}>ادامه بازی</button></>
      : modal === 'تاریخچه بازی‌های من' ? <>{history.length === 0 ? <div className="empty-state"><History size={38}/><h3>اولین رکوردت منتظرته!</h3><p>یک بازی تمرینی رو کامل کن تا اینجا ببینیش.</p></div> : history.map((item,index) => <div className="score-bar" key={index}><span>بازی {fa(index+1)}</span><span>{fa(item.seconds)} ثانیه · {fa(item.moves)} حرکت</span></div>)}</>
      : modal === 'شبکه‌های اجتماعی' ? <><p>لینک‌های رسمی نورویش در نسخه نهایی قرار می‌گیرند.</p></>
      : modal === 'پشتیبانی و تیکت‌ها' ? <div className="empty-state"><MessageCircle size={38}/><h3>کنارت هستیم</h3><p>ظاهر بخش پشتیبانی آماده است. ارسال پیام و پاسخ‌ها پس از اتصال سرویس فعلی فعال می‌شوند.</p></div>
      : modal === 'ورود به نورویش' ? <div className="empty-state"><UserRound size={38}/><h3>خوش اومدی!</h3><p>ورود وب و شناسایی تلگرام در این پیش‌نمایش به سرویس فعلی متصل نیستند.</p></div>
      : modal === 'درباره نورویش' ? <><div className="modal-symbol"><Heart size={40}/></div><p>نورویش دنیایی از بازی و چالش است؛ جایی که سرگرمی با جایزه و همراهی با خیریه‌ها معنا پیدا می‌کند. بازی کن، رقابت کن و در انتخاب اتفاق خوب بعدی سهیم باش.</p></>
      : modal === 'اعلان‌ها' ? <div className="empty-state"><Bell size={38}/><h3>همه‌چیز رو به راهه!</h3><p>اعلان تازه‌ای در این پیش‌نمایش نداریم.</p></div>
      : modal === 'پروفایل نمایشی تکمیل شد' ? <><div className="modal-symbol"><Check size={40}/></div><p>ظاهر پروفایلت به‌روزرسانی شد. این اطلاعات هنوز به حساب واقعی ارسال نشده‌اند.</p></>
      : modal === 'جوایز و شرایط لیگ' ? <><div className="modal-symbol"><Gift size={40}/></div><p>جایزه‌ها، زمان پایان لیگ و شرایط دریافت، پس از اعلام رسمی نورویش نمایش داده می‌شوند. جدول فعلی فقط نمونه طراحی است.</p></>
      : <><div className="modal-symbol"><Puzzle size={40}/></div><p>تصویر برای ۵ ثانیه نمایش داده می‌شود. پس از آن، با لمس دو قطعه جای آن‌ها را عوض کن. زمان‌سنج هنگام نمایش قطعات شروع می‌شود. هرچه سریع‌تر و با حرکت‌های کمتر تصویر را کامل کن.</p><p className="muted-text">قوانین رسمی، سهمیه و شرایط جوایز پس از اتصال به سرویس فعلی نمایش داده می‌شوند.</p></>}
    </DialogContent></Dialog>
  </div>;
}
