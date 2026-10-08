import React, { Component } from 'react';
import styled from 'styled-components';

// Классический демонстратор lifecycle: setInterval стартует в componentDidMount,
// clearInterval в componentWillUnmount — иначе таймер утечёт после размонтирования.

const Face = styled.div`
  font-family: 'Courier New', monospace;
  font-size: 48px;
  font-weight: 700;
  color: var(--accent, aqua);
  text-align: center;
  padding: 16px;
  border: 1px solid var(--border, #333);
  border-radius: 8px;
  background: var(--bg-elevated, #111);
`;

export default class Clock extends Component {
  state = { time: new Date().toLocaleTimeString() };
  intervalId = null;

  componentDidMount() {
    this.intervalId = setInterval(
      () => this.setState({ time: new Date().toLocaleTimeString() }),
      1000
    );
  }

  componentWillUnmount() {
    clearInterval(this.intervalId);
  }

  render() {
    return <Face>{this.state.time}</Face>;
  }
}
