import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import PropTypes from 'prop-types';
import MermaidChart from 'utils/MermaidChart';
import {
  CodeEditor,
  CodeHint,
  ColumnHeading,
  CountControls,
  CountDisplay,
  FlowCard,
  FlowGrid,
  FlowLine,
  Header,
  HookButton,
  HookList,
  LessonCard,
  LessonCopy,
  LessonEyebrow,
  LessonHeader,
  MermaidFrame,
  MainLayout,
  NextStepButton,
  Page,
  Panel,
  PanelLabel,
  ResultMessage,
  RunButton,
  StateBadge,
  StepDescription,
  TaskActions,
  TaskCode,
  TaskPanel,
  TaskPrompt,
} from './PlaygroundPage.styled';

const HOOKS = [
  'useState',
  'useEffect',
  'useCallback',
  'useMemo',
  'useRef',
  'useReducer',
  'useContext',
  'useLayoutEffect',
  'useImperativeHandle',
  'useId',
  'useDeferredValue',
  'useTransition',
  'useDebugValue',
  'useSyncExternalStore',
  'Custom Hooks',
];

const FLOW_STEPS = [
  {
    title: 'Действие',
    description: 'Пользователь нажимает кнопку и запускает обработчик.',
  },
  {
    title: 'Setter',
    description: 'setCount сообщает React новое значение состояния.',
  },
  {
    title: 'Новое состояние',
    description: 'React сохраняет новое значение и обновляет состояние компонента.',
  },
  {
    title: 'Рендер',
    description: 'Компонент запускается снова и показывает новое значение.',
  },
];

const USE_STATE_CHART = `flowchart TD
    A["Нажатие +1"] --> B["Вызов setCount"]
    B --> C["React сохраняет состояние"]
    C --> D["Компонент рендерится снова"]
    D --> E["На экране новое число"]`;

const ACCEPTED_ANSWERS = [
  'setCount(count + 1)',
  'setCount(current => current + 1)',
  'setCount(previousCount => previousCount + 1)',
];

function normalizeCode(code) {
  // Убираем пробелы и конечную точку с запятой, чтобы форматирование не мешало проверке.
  return code.replace(/\s+/g, '').replace(/;$/, '');
}

function isCorrectAnswer(code) {
  const normalizedCode = normalizeCode(code);
  // some проверяет, совпадает ли ответ хотя бы с одним допустимым вариантом.
  return ACCEPTED_ANSWERS.some(
    answer => normalizeCode(answer) === normalizedCode
  );
}

function UseStateTask({ onApply }) {
  const [answer, setAnswer] = useState('');
  const [result, setResult] = useState('idle');

  // Проверяет введённую строку и сохраняет для интерфейса статус ответа.
  function handleCheckAnswer() {
    setResult(isCorrectAnswer(answer) ? 'correct' : 'incorrect');
  }

  // Запускает настоящее обновление useState в центральном примере.
  function handleApplyAnswer() {
    onApply();
    setResult('applied');
  }

  // Сбрасывает прошлый результат, когда ученик меняет ответ.
  function handleAnswerChange(event) {
    setAnswer(event.target.value);
    setResult('idle');
  }

  return (
    <TaskPanel>
      <LessonHeader>
        <LessonEyebrow>МИНИ-ЗАДАЧА · 01</LessonEyebrow>
        <ColumnHeading>Обнови состояние</ColumnHeading>
      </LessonHeader>

      <TaskPrompt>
        Добавь единицу к <code>count</code>. Введи строку, которая обновляет
        состояние через <code>setCount</code>.
      </TaskPrompt>

      <TaskCode>
        <span>useState(0)</span>
        <span>↓</span>
        <span>setCount( ??? )</span>
      </TaskCode>

      <label htmlFor="use-state-answer">Твой код</label>
      <CodeEditor
        id="use-state-answer"
        spellCheck="false"
        autoCapitalize="off"
        autoComplete="off"
        autoCorrect="off"
        placeholder="Напиши строку setCount(...)"
        value={answer}
        onChange={handleAnswerChange}
        aria-describedby="task-code-hint task-result"
      />
      <CodeHint id="task-code-hint">
        Для этой задачи поле проверяет строку обновления. Оно не запускает
        произвольный JavaScript.
      </CodeHint>

      <TaskActions>
        <RunButton type="button" onClick={handleCheckAnswer}>
          Проверить
        </RunButton>
        {result === 'correct' && (
          <RunButton type="button" $secondary onClick={handleApplyAnswer}>
            Показать в демо
          </RunButton>
        )}
      </TaskActions>

      <ResultMessage id="task-result" role="status" aria-live="polite">
        {result === 'correct' && 'Верно. Setter принимает следующее значение.'}
        {result === 'incorrect' &&
          'Пока не совпало. Попробуй setCount(current => current + 1).'}
        {result === 'applied' &&
          'Шаг показан в центральной визуализации. Посмотри, как изменилось состояние.'}
      </ResultMessage>
    </TaskPanel>
  );
}

UseStateTask.propTypes = {
  onApply: PropTypes.func.isRequired,
};

export default function HooksPlayground() {
  const [count, setCount] = useState(0);
  const [activeStep, setActiveStep] = useState(0);
  const reduceMotion = useReducedMotion();

  // Функциональный updater получает предыдущее значение и возвращает следующее.
  function handleIncrement() {
    setCount(currentCount => currentCount + 1);
    setActiveStep(0);
  }

  // Функциональный updater безопасно вычисляет значение из предыдущего state.
  function handleDecrement() {
    setCount(currentCount => currentCount - 1);
    setActiveStep(0);
  }

  // Передаёт setter'у точное начальное значение для сброса.
  function handleReset() {
    setCount(0);
    setActiveStep(0);
  }

  // Переключает подсветку на следующий этап и не выходит за конец списка.
  function handleNextStep() {
    setActiveStep(currentStep =>
      // Math.min ограничивает индекс последним доступным шагом.
      Math.min(currentStep + 1, FLOW_STEPS.length - 1)
    );
  }

  return (
    <Page>
      <Header>
        <div>
          <LessonEyebrow>REACT LAB · ПРОТОТИП</LessonEyebrow>
          <h1>Хуки: интерактивный разбор</h1>
        </div>
        <StateBadge>
          <span />
          ЛОКАЛЬНЫЙ STATE
        </StateBadge>
      </Header>

      <MainLayout>
        <Panel as="nav" aria-label="Список хуков">
          <PanelLabel>СПИСОК ХУКОВ</PanelLabel>
          <HookList>
            {HOOKS.map((hook, index) => {
              const isAvailable = hook === 'useState';

              // map превращает каждый пункт массива хуков в кнопку навигации.
              return (
                <HookButton
                  key={hook}
                  type="button"
                  $active={isAvailable}
                  disabled={!isAvailable}
                  aria-current={isAvailable ? 'page' : undefined}
                  title={isAvailable ? 'Открыт пример useState' : 'Скоро'}
                >
                  {/* padStart добавляет ведущий ноль для одинаковой ширины номера. */}
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  {hook}
                  {!isAvailable && <small>СКОРО</small>}
                </HookButton>
              );
            })}
          </HookList>
        </Panel>

        <LessonCard>
          <LessonHeader>
            <LessonEyebrow>01 / СОСТОЯНИЕ КОМПОНЕНТА</LessonEyebrow>
            <ColumnHeading>useState</ColumnHeading>
            <LessonCopy>
              Хранит значение между рендерами. Setter просит React обновить
              состояние и повторно отрисовать компонент.
            </LessonCopy>
          </LessonHeader>

          <CountDisplay aria-live="polite" aria-label={`Счётчик: ${count}`}>
            <span>ТЕКУЩЕЕ СОСТОЯНИЕ</span>
            <motion.strong
              key={count}
              initial={{ opacity: 0, y: reduceMotion ? 0 : 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.2 }}
            >
              {count}
            </motion.strong>
            <code>const [count, setCount] = useState(0)</code>
          </CountDisplay>

          <CountControls aria-label="Изменить состояние счётчика">
            <button type="button" onClick={handleDecrement} aria-label="Уменьшить">
              −
            </button>
            <button type="button" onClick={handleIncrement}>
              +1
            </button>
            <button type="button" onClick={handleReset}>
              Сбросить
            </button>
          </CountControls>

          <PanelLabel>КАК МЕНЯЕТСЯ СОСТОЯНИЕ</PanelLabel>
          <FlowGrid aria-label="Этапы обновления состояния">
            {/* map создаёт кликабельную карточку для каждого этапа процесса. */}
            {FLOW_STEPS.map((step, index) => (
              <React.Fragment key={step.title}>
                <FlowCard
                  type="button"
                  $active={index === activeStep}
                  onClick={() => setActiveStep(index)}
                  aria-pressed={index === activeStep}
                >
                  <span>0{index + 1}</span>
                  <strong>{step.title}</strong>
                </FlowCard>
                {index < FLOW_STEPS.length - 1 && <FlowLine aria-hidden="true">→</FlowLine>}
              </React.Fragment>
            ))}
          </FlowGrid>

          <StepDescription key={activeStep}>
            <span>ШАГ 0{activeStep + 1}</span>
            <p>{FLOW_STEPS[activeStep].description}</p>
          </StepDescription>
          <NextStepButton
            type="button"
            onClick={handleNextStep}
            disabled={activeStep === FLOW_STEPS.length - 1}
          >
            Следующий этап <span aria-hidden="true">→</span>
          </NextStepButton>

          <PanelLabel>СХЕМА useState</PanelLabel>
          <MermaidFrame>
            <MermaidChart chart={USE_STATE_CHART} />
          </MermaidFrame>
        </LessonCard>

        <UseStateTask onApply={handleIncrement} />
      </MainLayout>
    </Page>
  );
}
