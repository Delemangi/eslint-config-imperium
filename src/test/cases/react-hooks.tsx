import { useEffect, useMemo, useRef, useState } from 'react';

let renderCount = 0;

export const Impure = () => <span>{Math.random()}</span>;

export const ReadsRef = () => {
  const ref = useRef(0);

  return <span>{ref.current}</span>;
};

export const MutatesState = () => {
  const [items] = useState<string[]>([]);

  items.push('extra');

  return <span>{items.length}</span>;
};

export const MutatesGlobal = () => {
  renderCount += 1;

  return <span>{renderCount}</span>;
};

export const SetsStateInRender = () => {
  const [value, setValue] = useState(0);

  setValue(1);

  return <span>{value}</span>;
};

export const SetsStateInEffect = () => {
  const [value, setValue] = useState(0);

  useEffect(() => {
    setValue(1);
  }, []);

  return <span>{value}</span>;
};

export const VoidMemo = () => {
  useMemo(() => {
    renderCount = 0;
  }, []);

  return null;
};
