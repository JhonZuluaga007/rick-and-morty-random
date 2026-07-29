import {
  Card,
  CardHeaderContainer,
  HeaderSubtitle,
  CardBody,
  CardFooter,
  HeaderTitle
} from "./elements";

export interface CardHeaderProps {
  title?: string;
  subtitle?: string;
}

const CardHeader = ({ title, subtitle }: CardHeaderProps) => (
  <CardHeaderContainer>
    {title && <HeaderTitle>{title}</HeaderTitle>}
    {subtitle && <HeaderSubtitle>{subtitle}</HeaderSubtitle>}
  </CardHeaderContainer>
);

export {
  Card,
  CardHeaderContainer,
  CardFooter,
  CardBody,
  HeaderTitle,
  CardHeader
};
