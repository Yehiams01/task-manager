import TaskCard from './TaskCard';
import LiquidGlass from './LiquidGlass';

function Column({ title, tasks, onMove, onDelete }) {
  return (
    <LiquidGlass
      className="column"
      borderRadius={28}
      glassThickness={40}
      bezelWidth={35}
      ior={2.2}
      blur={0.2}
      specularOpacity={0.35}
      specularSaturation={3}
      tintColor="255, 255, 255"
      tintOpacity={0.08}
      shadowColor="rgba(255, 255, 255, 0.3)"
      shadowBlur={14}
      shadowSpread={-4}
      outerShadowBlur={24}
    >
      <div className="column-header">
        <h2 className="column-title">{title}</h2>
        <span className="column-count">{tasks.length}</span>
      </div>
      <div className="column-tasks">
        {tasks.length === 0 && (
          <p className="column-empty">No tasks</p>
        )}
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} onMove={onMove} onDelete={onDelete} />
        ))}
      </div>
    </LiquidGlass>
  );
}

export default Column;
