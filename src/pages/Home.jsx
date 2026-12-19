import { useAuth } from '../context/AuthContext.jsx';
import { ActionLink, Card, PageHeading } from '../components/ui.jsx';

const features = [
  { mark: '▤', title: '학습 기록 모아보기', description: '분야와 진행 상태별로 공부한 내용을 한눈에 확인합니다.', to: '/items', link: '목록 보기' },
  { mark: '+', title: '오늘의 배움 기록하기', description: '배운 내용과 다음 목표를 작성하고 실시간 미리보기로 확인합니다.', to: '/items/new', link: '새 기록 작성' },
  { mark: '↗', title: '꾸준히 성장하기', description: '기록을 수정하고 상태를 갱신하며 학습 과정을 정리합니다.', to: '/guide', link: '사용 안내' }
];
export default function Home() {
  const { configured, user } = useAuth();
  return <>
    <section className="hero">
      <div className="hero-copy"><p className="eyebrow">나의 학습 다이어리</p><h1>작은 배움을 모아,<br /><em>큰 성장으로.</em></h1><p>오늘 익힌 기술과 생각을 기록하고, 내가 어디까지 왔는지 확인해 보세요.</p>
        <div className="hero-actions"><ActionLink to={user ? '/items' : '/login'}>{user ? '내 학습 기록 보기 →' : '학습 시작하기 →'}</ActionLink><ActionLink variant="secondary" to="/guide">사용 안내</ActionLink></div>
        {!configured && <p className="setup-text">현재 원격 저장소 연결 전입니다. 연결 후 실제 저장이 가능합니다.</p>}
      </div>
      <div className="hero-art" aria-hidden="true">
        <div className="paper paper-back"></div>
        <div className="paper paper-front"><span className="paper-date">MY STUDY NOTES</span><div className="paper-title">한 걸음씩,<br />매일 성장하기.</div><div className="paper-line"></div><div className="paper-line short"></div><div className="paper-line"></div><div className="paper-footer"><span>✦</span><span>LEARN · RECORD · GROW</span></div></div>
      </div>
    </section>
    <section className="section"><div className="section-heading"><h2>어떻게 사용할까요?</h2><p className="muted">기록하고, 돌아보고, 계속 발전하세요.</p></div><div className="feature-grid">{features.map(feature => <Card key={feature.title} className="feature"><div className="feature-icon" aria-hidden="true">{feature.mark}</div><h3>{feature.title}</h3><p>{feature.description}</p><ActionLink variant="text" to={feature.to}>{feature.link} →</ActionLink></Card>)}</div></section>
  </>;
}
