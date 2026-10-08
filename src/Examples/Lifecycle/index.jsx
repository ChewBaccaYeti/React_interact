import React, { Component } from 'react';
import Clock from './Clock';
import Modal from 'shared/components/Modal/Modal';

// Демо связки lifecycle-примеров: Clock (setInterval + cleanup)
// и Modal (createPortal + keydown subscription). Монтируем/размонтируем,
// чтобы видеть componentDidMount / componentWillUnmount в DevTools.

export default class LifecycleExamples extends Component {
  state = { showClock: true, showModal: false };

  toggleClock = () => this.setState(s => ({ showClock: !s.showClock }));
  openModal = () => this.setState({ showModal: true });
  closeModal = () => this.setState({ showModal: false });

  render() {
    const { showClock, showModal } = this.state;
    return (
      <section>
        <h2>Lifecycle demo</h2>
        <p>
          Mount / unmount showcase: componentDidMount, componentWillUnmount.
        </p>

        <div style={{ marginBottom: 24 }}>
          <button onClick={this.toggleClock} style={{ marginBottom: 12 }}>
            {showClock ? 'Unmount Clock' : 'Mount Clock'}
          </button>
          {showClock && <Clock />}
        </div>

        <div>
          <button onClick={this.openModal}>Open Modal (createPortal)</button>
          {showModal && (
            <Modal onClose={this.closeModal}>
              <h3>Portal modal</h3>
              <p>Esc or click backdrop to close.</p>
              <button onClick={this.closeModal}>Close</button>
            </Modal>
          )}
        </div>
      </section>
    );
  }
}
