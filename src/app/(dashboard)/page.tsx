export default function Home() {
  return (
    <>
      <div className='bg-brand-900 text-white'>법률 관리 시스템</div>

      <button className='bg-brand-700 hover:bg-brand-800 text-white'>
        사건 등록
      </button>

      <div className='bg-app-bg border border-app-border'>업무 대시보드</div>

      <span className='bg-status-progress-bg text-status-progress-text'>
        진행 중
      </span>

      <span className='bg-status-complete-bg text-status-complete-text'>
        완료
      </span>

      <span className='bg-status-pending-bg text-status-pending-text'>
        대기
      </span>

      <span className='bg-status-hold-bg text-status-hold-text'>보류</span>

      <span className='bg-status-urgent-bg text-status-urgent-text'>긴급</span>
    </>
  );
}
