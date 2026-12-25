import React, {useEffect, useState} from 'react';
import Footer from './Footer';

const BASE = import.meta.env.BASE_URL;
const asset = path => `${BASE}${path}`;

const NAV = [
  {label: 'HOME', href: 'https://vcc.tech/index'},
  {label: 'PEOPLE', href: 'https://vcc.tech/people'},
  {label: 'RESEARCH', href: 'https://vcc.tech/research'},
  {label: 'EDUCATION', href: 'https://vcc.tech/education'},
  {label: 'TECHNOLOGY', href: 'https://vcc.tech/technology'},
  {label: 'DOWNLOAD', href: './', active: true},
  {label: 'POSITION', href: 'https://vcc.tech/position'},
  {label: 'CONTACT', href: 'https://vcc.tech/contact'}
];

async function loadClassify(url) {
  try {
    const response = await fetch(url);
    const data = await response.json();
    if (data.code !== '0000' || !Array.isArray(data.data)) return [];
    return data.data.slice().sort((a, b) => (a.sort ?? 0) - (b.sort ?? 0)).map(item => item.classifyName || item).filter(Boolean);
  } catch {
    return [];
  }
}

export default function Chrome({children, sharedCount = 0, catalogSearch = false}) {
  const [fixed, setFixed] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openSub, setOpenSub] = useState('');
  const [people, setPeople] = useState([]);
  const [education, setEducation] = useState([]);
  const [position, setPosition] = useState([]);

  useEffect(() => {
    const onScroll = () => {
      if (!matchMedia('(min-width: 1001px)').matches) return;
      setFixed(window.scrollY > 110);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    loadClassify('https://vcc.tech/classify/list?classifyType=1').then(setPeople);
    loadClassify('https://vcc.tech/classify/list?classifyType=3').then(setEducation);
    loadClassify('https://vcc.tech/position/queryAllCode').then(setPosition);
  }, []);

  const toggleSub = key => setOpenSub(current => current === key ? '' : key);

  return <>
    <header>
      <div className="row header_logo" style={fixed ? {paddingBottom: 50} : undefined}>
        <div className="m_width">
          <div className="btn_div">
            <div className="col-md-6 col-xs-8 logo_img">
              <a href="https://vcc.tech/index"><img src={asset('assets/vcc/logo.png')} alt="" /></a>
            </div>
            <div className="col-md-6 text-right wel_right">
              <img className="wx_icon" src={asset('assets/vcc/qrcode1.png')} alt="" />
            </div>
          </div>
          <div className="min_nav">
            <div className="mini_right">
              <img className="menu_min" src={asset('assets/vcc/menu_min.png')} alt="" style={{display: menuOpen ? 'none' : 'block'}} onClick={() => setMenuOpen(true)} />
              <img className="close_min" src={asset('assets/vcc/close_min.png')} alt="" style={{display: menuOpen ? 'block' : 'none'}} onClick={() => setMenuOpen(false)} />
            </div>
            <div className="mini_left">
              <a href="https://vcc.tech/index">
                <div className="ml_logo">
                  <img src={asset('assets/vcc/vcc_logo.png')} alt="" />
                </div>
                <div className="ml_txt">
                  <p>深圳大学可视计算研究中心</p>
                  <p>visual computing research center</p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className={`row header_row${fixed ? ' fixNav' : ''}`}>
        <div className="m_width">
          <nav className="navbar">
            {NAV.map(item => (
              <a key={item.label} className={`navbar-brand${item.active ? ' active' : ''}`} href={item.href}><span>{item.label}</span></a>
            ))}
          </nav>
        </div>
      </div>
    </header>
    <div className="row">
      <div className="bg_main" style={{backgroundImage: `url("${asset('assets/vcc/banner.jpg')}")`}} />
    </div>
    <div>
      <div className="bgColor">
        <div className="d_ct">
          <div className="i_title">
            <img src={asset('assets/vcc/tl.png')} alt="" /> <span>WHAT WE SHARE</span><img src={asset('assets/vcc/tr.png')} alt="" />
          </div>
        </div>
      </div>
      <div className="row mb_distance">
        <div className="d_ct">
          <div className="share-toolbar">
            <p className="share-toolbar-summary">Up to now, we've shared {sharedCount} {sharedCount === 1 ? 'work' : 'works'}</p>
            {catalogSearch ? (
              <form className="share-toolbar-search" action={`${BASE}search.html`} method="get" role="search">
                <input type="search" name="q" placeholder="Search works…" aria-label="Search shared works" autoComplete="off" />
              </form>
            ) : null}
            <div className="share-toolbar-actions">
              <a className="share-capsule-btn" href="https://github.com/vcc-szu#we-share" target="_blank" rel="noopener noreferrer">View on GitHub</a>
              <a className="share-capsule-btn" href={`${BASE}feed.xml`}>RSS</a>
            </div>
          </div>
          {children}
        </div>
      </div>
    </div>
    <Footer />
    <div className="bg_modal" />
    <div className="min_bar" style={{height: menuOpen ? '100%' : 0}}>
      <nav className="min_navbar">
        <a className="min_bar_item" href="https://vcc.tech/index">HOME</a>
        <div className="min_bar_group">
          <a className="min_bar_item" href="javascript:void(0)" onClick={event => {event.preventDefault(); toggleSub('people');}}>
            PEOPLE
            <img className={`bar_more${openSub === 'people' ? ' rotate' : ''}`} src={asset('assets/vcc/bot_active.png')} alt="" />
          </a>
          <div className="sub_ct peo_sub" style={{display: openSub === 'people' ? 'block' : 'none'}}>
            {people.map(name => <a key={name} className="sub_bar min_bar_item" href={`https://vcc.tech/people?type=${encodeURIComponent(name)}`}>{name}</a>)}
          </div>
        </div>
        <a className="min_bar_item" href="https://vcc.tech/research">RESEARCH</a>
        <div className="min_bar_group">
          <a className="min_bar_item" href="javascript:void(0)" onClick={event => {event.preventDefault(); toggleSub('education');}}>
            EDUCATION
            <img className={`bar_more${openSub === 'education' ? ' rotate' : ''}`} src={asset('assets/vcc/bot_active.png')} alt="" />
          </a>
          <div className="sub_ct edu_sub" style={{display: openSub === 'education' ? 'block' : 'none'}}>
            {education.map(name => <a key={name} className="sub_bar min_bar_item" href={`https://vcc.tech/education?type=${encodeURIComponent(name)}`}>{name}</a>)}
          </div>
        </div>
        <a className="min_bar_item" href="https://vcc.tech/technology">TECHNOLOGY</a>
        <a className="min_bar_item" href="./">DOWNLOAD</a>
        <div className="min_bar_group">
          <a className="min_bar_item" href="javascript:void(0)" onClick={event => {event.preventDefault(); toggleSub('position');}}>
            POSITION
            <img className={`bar_more${openSub === 'position' ? ' rotate' : ''}`} src={asset('assets/vcc/bot_active.png')} alt="" />
          </a>
          <div className="sub_ct pos_sub" style={{display: openSub === 'position' ? 'block' : 'none'}}>
            {position.map(name => <a key={name} className="sub_bar min_bar_item" href={`https://vcc.tech/position?type=${encodeURIComponent(name)}`}>{name}</a>)}
          </div>
        </div>
        <a className="min_bar_item" href="https://vcc.tech/contact">CONTACT</a>
      </nav>
    </div>
  </>;
}
