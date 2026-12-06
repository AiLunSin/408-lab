import { lazy, Suspense, useState } from 'react';

// 路由级懒加载：各页面（尤其包含全部单元的 UnitPage）单独分包，缩小首屏体积。
const SyllabusBoardPage = lazy(() => import('./pages/SyllabusBoardPage'));
const LearningMapPage = lazy(() => import('./pages/LearningMapPage'));
const CardsPage = lazy(() => import('./pages/CardsPage'));
const UnitPage = lazy(() => import('./pages/UnitPage'));

type View = 'board' | 'map' | 'cards' | 'unit';

export default function App() {
  const [view, setView] = useState<View>('map');
  const [unitId, setUnitId] = useState('ds-linear-list-stack');

  return (
    <>
      <header className="site-header">
        <div className="logo">
          408<span>·</span>Lab
        </div>
        <nav className="top-nav" aria-label="主导航">
          <button type="button" className={view === 'board' ? 'active' : ''} onClick={() => setView('board')}>
            考纲覆盖看板
          </button>
          <button type="button" className={view === 'map' ? 'active' : ''} onClick={() => setView('map')}>
            学习地图
          </button>
          <button type="button" className={view === 'cards' ? 'active' : ''} onClick={() => setView('cards')}>
            知识卡片
          </button>
          <button type="button" className={view === 'unit' ? 'active' : ''} onClick={() => setView('unit')}>
            学习单元
          </button>
        </nav>
        <span className="tag primary" style={{ marginLeft: 'auto' }}>
          M2 原型
        </span>
      </header>
      <Suspense fallback={<div className="board"><p className="hint">加载中…</p></div>}>
        {view === 'board' && <SyllabusBoardPage />}
        {view === 'map' && (
          <LearningMapPage
            onOpenUnit={(id) => {
              setUnitId(id);
              setView('unit');
            }}
          />
        )}
        {view === 'cards' && <CardsPage />}
        {view === 'unit' && <UnitPage unitId={unitId} />}
      </Suspense>
    </>
  );
}