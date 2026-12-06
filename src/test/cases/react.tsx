export const Component = () => {
  return <div children="text"></div>;
};

export const Nested = () => {
  const Inner = () => <span>nested</span>;

  return <Inner />;
};

export const Greeting = ({ name }: { name: string; unused: number }) => <p>{name}</p>;
