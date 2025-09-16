type ChildComponentProps = {
  render: (name: string) => React.ReactNode;
};

export const ChildComponent: React.FC<ChildComponentProps> = ({ render }) => {
  const name = "TeffCode";
  return <>{render(name)}</>;
};

export const ParentComponent = () => {
  return <ChildComponent render={(name) => <p>Hello, {name}!</p>} />;
};
