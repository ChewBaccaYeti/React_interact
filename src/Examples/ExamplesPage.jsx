import React from 'react';
import LifecycleExamples from './Lifecycle';
import AsyncStateMachine from './AsyncStateMachine';
import FormikDemo from './Forms';
import PropsExamples from './Props';
import Container from 'Container/Container.styled';

// Единая страница /examples: собирает все учебные демо из polygon-репо
// и локальные props-демо. Каждый блок в своём <Container>, чтобы
// визуально разделить и не ломать существующий стиль Container.

export default function ExamplesPage() {
  return (
    <>
      <Container>
        <LifecycleExamples />
      </Container>
      <Container>
        <AsyncStateMachine />
      </Container>
      <Container>
        <FormikDemo />
      </Container>
      <Container>
        <PropsExamples />
      </Container>
    </>
  );
}
