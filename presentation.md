<!-- alignment: center -->

STATE (Objects for States)
==========================

<!-- speaker_note: Паттерн State — который позволяет объекту изменять свое поведение в зависимости от внутреннего состояния. -->

<!-- column_layout: [2, 1] -->
<!-- column: 0 -->
<!-- alignment: left -->

<!-- pause -->

**Паттерн State — это поведенческий паттерн,  
который позволяет объекту изменять своё поведение  
при изменении внутреннего состояния.**

<!-- pause -->

Извне кажется, будто объект изменил свой класс.

<!-- column: 1 -->
<!-- alignment: center -->

<!-- pause -->

![image:width:100%](fine.gif)

**Один объект.  
Разные состояния.  
Разное поведение.**

<!-- reset_layout -->

<!-- end_slide -->

What's the Problem?
===================

<!-- alignment: left -->

```file
path: src/bad-job.ts
language: typescript
start_line: 9
end_line: 56
```

<!--
speaker_note: |
  Класс Job имеется Status, методы init, run и abort проверяют значение статуса и взависимости от этого делают или не делают действия.
  Чем больше операций и состояний, тем больше ветвлений приходится поддерживать.

  Джоба имеет несколько состояний, и в каждом методе нам надо смотреть на текущее состояние, чтобы произвести действия.
  В итоге с 3х и более состояний уже получается нагромождение условных конструкций.
  Да и самим методов в классе Job может также быть множество, где также надо будет действовать в зависимости от состояния.
  Поэтому, чтобы сделать программу более гибкой, в данном случае мы можем применить паттерн Состояние.

-->

<!-- end_slide -->

<!-- alignment: center -->

**How State Solves It**
===================

<!-- column_layout: [3, 2] -->
<!-- column: 0 -->
<!-- alignment: center -->

<!--
speaker_note: |
  Client вызывает публичную операцию Context.
  Context хранит текущий State и делегирует ему запрос через общий интерфейс.
  ConcreteState выполняет специфичное для состояния поведение.
  Если требуется переход, ConcreteState вызывает у Context метод transitionTo(nextState).
  Context заменяет текущий State и передаёт новому состоянию обратную ссылку на себя.
  Переход необязателен: State может оставить состояние прежним или выбросить ошибку.
  Client не знает, какой ConcreteState сейчас активен, и продолжает работать только с Context.
-->

```text
Client    Context    State
  │          │          │
  │ request()│          │
  │─────────▶│          │
  │          │ handle() │
  │          │─────────▶│
  │          │          │
  │      transitionTo(nextState)
  │          │◀─────────│
  │◀─────────│          │
```

<!-- pause -->

**Context** хранит текущий **State**  
и делегирует ему запрос.

<!-- pause -->

Client работает только с **Context**;  
поведение выбирает текущий **State**.

<!-- column: 1 -->
<!-- alignment: center -->
<!-- pause -->

![image:width:100%](state-structure.png)

<!-- alignment: left -->
<!-- pause -->

**Context** — API для Client, хранит State и делегирует.

<!-- pause -->

**State** — общий интерфейс поведения.

<!-- pause -->

**ConcreteState** — поведение и переходы.

<!-- reset_layout -->

<!-- end_slide -->

State: JobState
====================

<!-- alignment: left -->

```file
path: src/job.ts
language: typescript
start_line: 30
end_line: 47
```

<!--
speaker_note: |
  JobState хранит обратную ссылку на Context. Все три операции абстрактные, поэтому каждый ConcreteState обязан явно определить init, run и abort.
-->

<!-- end_slide -->

Context: Job
==================

<!-- alignment: left -->

```file
path: src/job.ts
language: typescript
start_line: 1
end_line: 26
```

<!--
speaker_note: |
  Job — это Context. Он хранит объект JobState и делегирует ему init, run и abort. На слайде показаны init и run; abort устроен так же. Сам Job больше не проверяет enum.
-->

<!-- end_slide -->

<!-- alignment: center -->

Concrete States
==================

```file
path: src/job.ts
language: typescript
start_line: 49
end_line: 68
```

<!-- column_layout: [1, 1] -->
<!-- column: 0 -->
<!-- alignment: center -->

```file
path: src/job.ts
language: typescript
start_line: 70
end_line: 92
```

<!-- column: 1 -->
<!-- alignment: center -->

```file
path: src/job.ts
language: typescript
start_line: 93
end_line: 110
```

<!-- reset_layout -->

<!--
speaker_note: |
  Concrete State. Каждый стейт - своя реалицазия.
  Так же переключение между стейтами работает внутри стейта.
-->

<!-- end_slide -->

Applicability & Consequences
============================

<!-- column_layout: [1, 1] -->
<!-- column: 0 -->
<!-- alignment: left -->

<!--
speaker_note: |
  Реализация паттерна позволяет вынести поведение, зависящее от текущего состояния объекта,
  в отдельные классы, и избежать перегруженности методов объекта условными конструкциями, как if..else или switch.
  Кроме того, при необходимости мы можем ввести в систему новые классы состояний,
  а имеющиеся классы состояний использовать в других объектах.
  
-->

**When to Use State**

<!-- incremental_lists: true -->

- Поведение кардинально меняется в зависимости от внутреннего состояния.
- Много похожих условных операторов которые повторяются в разных операциях.
- Переходы между состояниями имеют правила и ограничения.

<!-- incremental_lists: false -->
<!-- column: 1 -->
<!-- alignment: left -->

**Consequences**

<!-- incremental_lists: true -->

- Поведение состояния локализовано.
- Переходы становятся явными.
- Новое состояние — отдельный класс.
- Исчезают повторяющиеся `if` и `switch`.
- Цена — больше классов и распределённая логика.

<!-- incremental_lists: false -->
<!-- reset_layout -->

<!-- end_slide -->

Takeaway
========

<!--
speaker_note: |
  State превращает состояние из значения в объект с поведением.
  Context не спрашивает каой у меня статус он делегирует запрос .handle(context)
-->

<!-- alignment: center -->

Паттерн **State** — подходящий инструмент для управления состоянием объектов и организации чистого кода.

Его стоит использовать, когда требуется более сложная система управления состояниями с поддержкой переходов, валидации и визуализации.

Он полезен, когда поведение объекта сложно и зависит от множества состояний

<!--
speaker_note: |
  Еще примеры: document - draft, moderate, published
  player - куча кнопок и функций по типу паузы, некст прив трек, начать проигрышь и т.д., ready state, playing state.
  
-->

![image:width:100%](meme-state.png)
