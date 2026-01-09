import styled from "styled-components";
import { Container } from "../../shared/Container";

const HeaderWrap = styled.header`
  position: sticky;
  top: 0;
  z-index: 20;

  padding-inline: 16px;

  background-color: green;
  backdrop-filter: blur(10px);
  border-bottom: 1px solid red;
`;

const HeaderRow = styled.div`
  height: 72px;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const Brand = styled.a`
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-weight: 800;
  font-size: 24px;
  letter-spacing: 0.2px;
  color: white;
`;

const Nav = styled.nav`
  display: flex;
  align-items: center;
  gap: 24px;
`;

const NavLink = styled.a`
  text-decoration: none;
  font-size: 14px;
  color: white;
  transition: 0.18s ease;

  &:hover {
    color: rebeccapurple;
  }
`;
const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

const GhostButton = styled.button`
  height: 40px;
  padding: 0 12px;
  border-radius: 12px;
  border: 1px solid red;
  background: transparent;
  color: white;

  cursor: pointer;
  transition: 0.18s ease;

  &:hover {
    background: rebeccapurple;
    transform: translateY(-1px);
  }

  &:active {
    transform: translateY(0);
  }
`;

const PrimaryButton = styled.button`
  height: 40px;
  padding: 0 16px;

  border-radius: 12px;
  border: 1px solid red;
  background: rebeccapurple;
  color: white;

  font-weight: 700;
  cursor: pointer;
  transition: 0.18s ease;

  &:hover {
    filter: brightness(0.96);
    transform: translateY(-1px);
  }

  &:active {
    transform: translateY(0);
  }
`;

export const Header = () => {
  return (
    <HeaderWrap>
      <Container>
        <HeaderRow>
          <Brand href="#top" aria-label="Термометрія - на головну">
            Термометрія
          </Brand>

          <Nav>
            <NavLink href="#section1">Section 1</NavLink>
            <NavLink href="#section1">Section 2</NavLink>
            <NavLink href="#section1">Section 3</NavLink>
            <NavLink href="#section1">Section 4</NavLink>
          </Nav>

          <Actions>
            <GhostButton type="button">Ghost button</GhostButton>
            <PrimaryButton type="button">Primary button</PrimaryButton>
          </Actions>
        </HeaderRow>
      </Container>
    </HeaderWrap>
  );
};
