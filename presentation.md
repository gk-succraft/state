<!-- alignment: center -->

STATE (Objects for States)
==========================

<!-- speaker_note: Паттерн State — способ организовать поведение, которое меняется вместе с внутренним состоянием объекта. -->

<!-- column_layout: [3, 2] -->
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
start_line: 1
end_line: 49
```

<!--
speaker_note: |
  Класс Job имеется Status, методы init, run и abort проверяют значение статуса и взависимости от этого делают или не делают действия. Чем больше операций и состояний, тем больше ветвлений приходится поддерживать.
-->

<!-- end_slide -->

<!-- no_footer -->
<!-- alignment: center -->

**How State Solves It**
===================

<!-- column_layout: [3, 2] -->
<!-- column: 0 -->
<!-- alignment: center -->

```text
Client     Context     State
  │ request()│           │
  │─────────▶│           │
  │          │ handle()  │
  │          │──────────▶│
  │          │◀──────────│
  │          │ next      │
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

**Context** — интерфейс для Client, хранит State и делегирует запросы.

<!-- pause -->

**State** — общий интерфейс поведения, скрывающий детали состояний.

<!-- pause -->

**ConcreteState** — поведение одного состояния и переходы.

<!-- reset_layout -->

<!--
speaker_note: |
  Клиент отправляет запрос Context.
  Context хранит текущий State и делегирует запрос ему.
  State задаёт общий интерфейс.
  ConcreteState выполняет специфичное поведение и при необходимости меняет состояние Context.
  Клиенту не нужно знать, какой ConcreteState сейчас активен.
-->

<!-- end_slide -->

State: JobState
====================

<!-- alignment: left -->

```file
path: src/job.ts
language: typescript
start_line: 27
end_line: 46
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

<!-- no_footer -->
<!-- alignment: center -->

Concrete States
==================

```file
path: src/job.ts
language: typescript
start_line: 47
end_line: 64
```

<!-- column_layout: [1, 1] -->
<!-- column: 0 -->
<!-- alignment: center -->

```file
path: src/job.ts
language: typescript
start_line: 66
end_line: 85
```

<!-- column: 1 -->
<!-- alignment: center -->

```file
path: src/job.ts
language: typescript
start_line: 87
end_line: 103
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

<!-- no_footer -->
<!-- column_layout: [1, 1] -->
<!-- column: 0 -->
<!-- alignment: left -->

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

<!-- alignment: center -->

**State превращает состояние  
из значения в объект с поведением.**

<!-- pause -->

Context не спрашивает:

`«Какой у меня сейчас status?»`

<!-- pause -->

Он делегирует запрос:

`currentState.handle(context)`

<!-- pause -->

**Меняем State — меняется поведение Context.**

![image:width:100%](meme-state.png)
