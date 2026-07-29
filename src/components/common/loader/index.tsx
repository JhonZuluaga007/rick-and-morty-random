import LoaderContainer, { type LoaderContainerProps } from "./elements";

export interface LoaderProps extends LoaderContainerProps {
  className?: string;
}

const Loader = ({ size, alignSelf, className, marginT }: LoaderProps) => (
  <LoaderContainer
    className={className}
    size={size}
    alignSelf={alignSelf}
    marginT={marginT}
  >
    <div />
    <div />
    <div />
    <div />
  </LoaderContainer>
);

export default Loader;
