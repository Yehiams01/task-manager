import { useState } from 'react';
import LiquidGlass from './LiquidGlass';

function AddTaskForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd(title, description);
    setTitle('');
    setDescription('');
  }

  return (
    <LiquidGlass
      className="add-task-glass"
      borderRadius={22}
      glassThickness={35}
      bezelWidth={30}
      ior={2.0}
      blur={0.2}
      specularOpacity={0.3}
      specularSaturation={2}
      tintColor="255, 255, 255"
      tintOpacity={0.07}
      shadowColor="rgba(255, 255, 255, 0.25)"
      shadowBlur={12}
      shadowSpread={-3}
      outerShadowBlur={16}
    >
      <form className="add-task-form" onSubmit={handleSubmit}>
        <div className="form-fields">
          <input
            type="text"
            placeholder="What needs to be done?"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="input-title"
          />
          <input
            type="text"
            placeholder="Add a description (optional)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="input-desc"
          />
        </div>
        <button type="submit" className="btn btn-add" aria-label="Add task">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
        </button>
      </form>
    </LiquidGlass>
  );
}

export default AddTaskForm;
