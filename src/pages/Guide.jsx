import { ActionLink, Card, PageHeading } from '../components/ui.jsx';
import { useAuth } from '../context/AuthContext.jsx';
export default function Guide() {
  const { configured } = useAuth();
  return <><PageHeading eyebrow="HOW TO USE" title="사용 안내" description="하루공부를 이용하는 방법을 확인하세요." />
    <div className="guide-grid"><Card><h2>1. 로그인</h2><p>이메일 계정으로 로그인하거나 게스트로 시작합니다. 기록은 사용자별로 저장됩니다.</p></Card><Card><h2>2. 기록 작성</h2><p>제목과 학습 내용을 입력하고 분야·상태를 선택한 뒤 저장합니다.</p></Card><Card><h2>3. 목록과 상세</h2><p>검색 또는 필터로 기록을 찾고 카드의 상세 보기에서 내용을 확인합니다.</p></Card><Card><h2>4. 수정과 삭제</h2><p>상세 페이지에서 내용을 수정하거나 삭제를 확인하여 기록을 관리합니다.</p></Card></div>
    <Card className="connection-card"><h2>데이터 저장소</h2><p>{configured ? 'Supabase 연결 환경변수가 설정되어 있습니다. 로그인 및 CRUD 요청으로 실제 연결을 확인할 수 있습니다.' : 'Supabase 연결 환경변수가 아직 설정되지 않았습니다. 프로젝트 생성 및 SQL 실행, .env 작성 방법은 README.md에 설명되어 있습니다.'}</p><ActionLink to="/login">로그인 화면 →</ActionLink></Card></>;
}
