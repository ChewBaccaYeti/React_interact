import styled, { keyframes } from 'styled-components';

const pulse = keyframes`
  from { box-shadow: 0 0 0 0 rgba(92, 166, 255, 0.24); }
  to { box-shadow: 0 0 0 7px rgba(92, 166, 255, 0); }
`;

export const Page = styled.main`
  min-height: calc(100vh - 64px);
  padding: 28px clamp(16px, 3vw, 44px) 40px;
  color: #e7efff;
  background-color: #080d18;
  background-image:
    linear-gradient(rgba(67, 103, 164, 0.08) 1px, transparent 1px),
    linear-gradient(90deg, rgba(67, 103, 164, 0.08) 1px, transparent 1px),
    radial-gradient(ellipse at 50% 0%, rgba(32, 71, 139, 0.22), transparent 58%);
  background-size: 32px 32px, 32px 32px, auto;
`;

export const Header = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  max-width: 1600px;
  margin: 0 auto 22px;

  h1 {
    margin-top: 5px;
    color: #e7efff;
    font: 600 clamp(21px, 2.4vw, 30px) / 1.2 'SFMono-Regular', Consolas, monospace;
    letter-spacing: -0.04em;
  }
`;

export const MainLayout = styled.div`
  display: grid;
  grid-template-columns: minmax(190px, 0.68fr) minmax(420px, 1.55fr) minmax(300px, 1fr);
  align-items: start;
  gap: 14px;
  max-width: 1600px;
  margin: 0 auto;

  @media (max-width: 900px) and (min-width: 641px) {
    grid-template-columns: minmax(0, 0.7fr) minmax(0, 1.25fr) minmax(0, 1fr);
    gap: 8px;

    & > :last-child {
      grid-column: auto;
    }
  }

  @media (max-width: 640px) {
    grid-template-columns: minmax(0, 1fr);

    & > :last-child {
      grid-column: auto;
    }
  }
`;

export const Panel = styled.aside`
  min-width: 0;
  padding: 15px 12px;
  border: 1px solid #263956;
  border-radius: 8px;
  background: rgba(10, 17, 31, 0.94);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.18);
`;

export const LessonCard = styled.section`
  min-width: 0;
  padding: clamp(18px, 2.3vw, 30px);
  border: 1px solid #30466b;
  border-radius: 8px;
  background: linear-gradient(145deg, rgba(14, 23, 41, 0.98), rgba(8, 14, 26, 0.97));
  box-shadow: 0 18px 50px rgba(0, 0, 0, 0.24), inset 0 1px rgba(161, 192, 255, 0.04);
`;

export const TaskPanel = styled(Panel)`
  display: flex;
  flex-direction: column;
  gap: 13px;
  padding: 18px;
  border-color: #30466b;

  label {
    color: #bac9e4;
    font: 600 11px / 1.4 'SFMono-Regular', Consolas, monospace;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }
`;

export const LessonHeader = styled.div`
  margin-bottom: 20px;
`;

export const LessonEyebrow = styled.div`
  color: #76a9ff;
  font: 600 10px / 1.5 'SFMono-Regular', Consolas, monospace;
  letter-spacing: 0.13em;
`;

export const ColumnHeading = styled.h2`
  margin-top: 7px;
  color: #f0f5ff;
  font: 650 25px / 1.25 'SFMono-Regular', Consolas, monospace;
`;

export const LessonCopy = styled.p`
  max-width: 640px;
  margin-top: 10px;
  color: #9fb0cc;
  font-size: 13px;
  line-height: 1.65;
`;

export const PanelLabel = styled.div`
  margin-bottom: 12px;
  color: #7588a9;
  font: 600 9px / 1.4 'SFMono-Regular', Consolas, monospace;
  letter-spacing: 0.12em;
`;

export const HookList = styled.div`
  display: grid;
  gap: 4px;

  @media (max-width: 640px) {
    display: flex;
    overflow-x: auto;
    padding: 2px 2px 7px;
  }
`;

export const HookButton = styled.button`
  display: grid;
  grid-template-columns: 24px minmax(0, 1fr) auto;
  align-items: center;
  gap: 7px;
  width: 100%;
  min-height: 34px;
  padding: 6px 7px;
  border: 1px solid ${({ $active }) => ($active ? '#4f83d4' : 'transparent')};
  border-radius: 5px;
  color: ${({ $active }) => ($active ? '#f0f5ff' : '#687894')};
  background: ${({ $active }) => ($active ? 'rgba(42, 87, 158, 0.24)' : 'transparent')};
  text-align: left;
  font: 500 11px / 1.35 'SFMono-Regular', Consolas, monospace;
  cursor: ${({ disabled }) => (disabled ? 'not-allowed' : 'pointer')};
  transition: background 160ms ease, border-color 160ms ease;

  & > span {
    color: ${({ $active }) => ($active ? '#78aaff' : '#52617a')};
    font-size: 9px;
  }

  small {
    color: #53617a;
    font-size: 7px;
    letter-spacing: 0.08em;
  }

  &:focus-visible {
    outline: 2px solid #81b2ff;
    outline-offset: 2px;
  }

  &:not(:disabled):hover {
    border-color: #4f83d4;
    background: rgba(42, 87, 158, 0.24);
  }

  &:disabled {
    opacity: 0.68;
  }

  @media (max-width: 640px) {
    width: 140px;
    flex: 0 0 140px;
  }

  @media (max-width: 900px) and (min-width: 641px) {
    grid-template-columns: 15px minmax(0, 1fr);
    gap: 3px;
    padding: 5px 4px;
    font-size: 8px;
    letter-spacing: -0.02em;
    overflow-wrap: anywhere;

    small {
      display: none;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

export const StateBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 10px;
  border: 1px solid #285944;
  border-radius: 4px;
  color: #82d8ac;
  background: rgba(31, 87, 63, 0.16);
  font: 600 9px / 1 'SFMono-Regular', Consolas, monospace;
  letter-spacing: 0.06em;

  span {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: #64d99e;
    animation: ${pulse} 1.8s ease-out infinite;
  }

  @media (prefers-reduced-motion: reduce) {
    span {
      animation: none;
    }
  }
`;

export const CountDisplay = styled.div`
  display: grid;
  justify-items: center;
  gap: 10px;
  margin: 4px 0 16px;
  padding: 27px 14px 21px;
  border: 1px solid #263c5f;
  border-radius: 7px;
  background:
    linear-gradient(rgba(52, 86, 136, 0.07) 1px, transparent 1px),
    linear-gradient(90deg, rgba(52, 86, 136, 0.07) 1px, transparent 1px),
    rgba(5, 11, 22, 0.68);
  background-size: 20px 20px;

  & > span {
    color: #6f86a9;
    font: 600 9px / 1.4 'SFMono-Regular', Consolas, monospace;
    letter-spacing: 0.14em;
  }

  strong {
    display: block;
    min-height: 58px;
    color: #8fc0ff;
    font: 600 54px / 1.1 'SFMono-Regular', Consolas, monospace;
    text-shadow: 0 0 30px rgba(77, 147, 255, 0.35);
  }

  code {
    padding: 5px 8px;
    border: 1px solid #203452;
    border-radius: 4px;
    color: #b6c7e4;
    background: #0c1525;
    font-size: 10px;
  }
`;

export const CountControls = styled.div`
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-bottom: 29px;

  button {
    min-width: 44px;
    min-height: 36px;
    padding: 7px 12px;
    border: 1px solid #385986;
    border-radius: 4px;
    color: #d7e5ff;
    background: #142541;
    font: 600 12px / 1 'SFMono-Regular', Consolas, monospace;
    cursor: pointer;
    transition: border-color 160ms ease, background 160ms ease;
  }

  button:hover {
    border-color: #6aa2f4;
    background: #1b355b;
  }

  button:focus-visible {
    outline: 2px solid #81b2ff;
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    button {
      transition: none;
    }
  }
`;

export const FlowGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 22px minmax(0, 1fr) 22px minmax(0, 1fr) 22px minmax(0, 1fr);
  align-items: center;
  gap: 3px;

  @media (max-width: 900px) and (min-width: 641px) {
    grid-template-columns: repeat(4, minmax(0, 1fr));

    & > span {
      display: none;
    }
  }

  @media (max-width: 520px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));

    & > :nth-child(even) {
      display: none;
    }
  }
`;

export const FlowCard = styled.button`
  display: grid;
  justify-items: start;
  gap: 9px;
  min-height: 68px;
  padding: 10px;
  border: 1px solid ${({ $active }) => ($active ? '#6799e9' : '#263956')};
  border-radius: 5px;
  color: ${({ $active }) => ($active ? '#eaf2ff' : '#91a2bf')};
  background: ${({ $active }) => ($active ? 'rgba(42, 88, 158, 0.3)' : 'rgba(10, 17, 31, 0.7)')};
  text-align: left;
  cursor: pointer;
  transition: border-color 180ms ease, background 180ms ease, transform 180ms ease;

  span {
    color: #6f9fe6;
    font: 600 9px / 1 'SFMono-Regular', Consolas, monospace;
  }

  strong {
    font: 600 10px / 1.3 'SFMono-Regular', Consolas, monospace;
  }

  &:hover {
    transform: translateY(-2px);
  }

  &:focus-visible {
    outline: 2px solid #81b2ff;
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;

    &:hover {
      transform: none;
    }
  }
`;

export const FlowLine = styled.span`
  color: #5a83bd;
  text-align: center;
  font-size: 15px;
`;

export const StepDescription = styled.div`
  min-height: 66px;
  margin-top: 15px;
  padding: 12px 14px;
  border-left: 2px solid #5b91e4;
  background: rgba(26, 48, 80, 0.38);
  animation: step-in 180ms ease-out;

  @keyframes step-in {
    from { opacity: 0.5; transform: translateY(4px); }
    to { opacity: 1; transform: translateY(0); }
  }

  span {
    color: #82b2ff;
    font: 600 9px / 1.4 'SFMono-Regular', Consolas, monospace;
    letter-spacing: 0.1em;
  }

  p {
    margin-top: 5px;
    color: #b3c1d9;
    font-size: 12px;
    line-height: 1.5;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

export const MermaidFrame = styled.div`
  overflow: hidden;
  padding: 10px 8px 0;
  border: 1px solid #263956;
  border-radius: 5px;
  background: rgba(5, 11, 22, 0.58);

  svg {
    max-width: 100%;
    height: auto;
  }
`;

export const NextStepButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  margin-top: 9px;
  padding: 9px 12px;
  border: 1px solid #2d456a;
  border-radius: 4px;
  color: #b9c9e2;
  background: rgba(17, 31, 52, 0.7);
  font-size: 11px;
  cursor: pointer;

  &:hover:not(:disabled) {
    border-color: #6899e5;
    color: #eff5ff;
  }

  &:focus-visible {
    outline: 2px solid #81b2ff;
    outline-offset: 2px;
  }

  &:disabled {
    opacity: 0.45;
    cursor: default;
  }
`;

export const TaskPrompt = styled.p`
  color: #bac8df;
  font-size: 12px;
  line-height: 1.6;

  code {
    color: #a9cbff;
    font: 11px 'SFMono-Regular', Consolas, monospace;
  }
`;

export const TaskCode = styled.div`
  display: grid;
  justify-items: center;
  gap: 6px;
  padding: 12px;
  border: 1px solid #253a5b;
  border-radius: 5px;
  color: #99b5df;
  background: #091221;
  font: 11px / 1.4 'SFMono-Regular', Consolas, monospace;
`;

export const CodeEditor = styled.textarea`
  width: 100%;
  min-height: 130px;
  resize: vertical;
  padding: 12px;
  border: 1px solid #2d456a;
  border-radius: 5px;
  outline: none;
  color: #d9e7ff;
  background: #070d18;
  font: 12px / 1.65 'SFMono-Regular', Consolas, monospace;
  tab-size: 2;

  &::placeholder {
    color: #536887;
    opacity: 1;
  }

  &:focus {
    border-color: #75a8f4;
    box-shadow: 0 0 0 2px rgba(91, 145, 228, 0.18);
  }
`;

export const CodeHint = styled.p`
  color: #7184a2;
  font-size: 10px;
  line-height: 1.55;
`;

export const TaskActions = styled.div`
  display: grid;
  gap: 7px;
`;

export const RunButton = styled.button`
  width: 100%;
  min-height: 37px;
  padding: 8px 11px;
  border: 1px solid ${({ $secondary }) => ($secondary ? '#376b56' : '#477fd0')};
  border-radius: 4px;
  color: ${({ $secondary }) => ($secondary ? '#9ce0bd' : '#f0f6ff')};
  background: ${({ $secondary }) => ($secondary ? '#10261e' : '#1f4e91')};
  font: 600 11px / 1.2 'SFMono-Regular', Consolas, monospace;
  cursor: pointer;
  transition: filter 150ms ease, transform 150ms ease;

  &:hover {
    filter: brightness(1.18);
    transform: translateY(-1px);
  }

  &:focus-visible {
    outline: 2px solid #a1c6ff;
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;

    &:hover {
      transform: none;
    }
  }
`;

export const ResultMessage = styled.p`
  min-height: 34px;
  color: #8fc8ad;
  font-size: 11px;
  line-height: 1.55;
`;
