// Context
import {JobStatus} from "./bad-job";

class Job {
  private state!: JobState;

  public constructor(initialState: JobState) {
    this.transitionTo(initialState);
  }

  public init(): void {
    this.state.init();
  }

  public run(): void {
    this.state.run();
  }

  public abort(): void {
    this.state.abort();
  }

  public transitionTo(state: JobState): void {
    this.state = state;
    this.state.setContext(this);
  }
}


// State base interface
abstract class JobState {
  protected context!: Job;

  public setContext(context: Job): void {
    this.context = context;
  }

  protected setState(state: JobState): void {
    this.context.transitionTo(state);
  }

  public abstract init(): void;

  public abstract run(): void;

  public abstract abort(): void;
}

// Concrete state
class PendingState extends JobState {
  public override init(): void {

    // init actions
    console.log(`Job initiation processing...`);

    this.setState(new InitState());
  }

  public override run(): void {
    throw new Error('Pending job must be initialized before run');
  }

  public override abort(): void {
    // do some actions to abort pending job
    console.log(`Job aborted`);
    this.setState(new AbortedState());
  }
}

// Concrete state
class InitState extends JobState {
  public override init(): void {
    throw new Error('Job is already initialized');
  }

  public override run(): void {
    this.setState(new InProgressState());

    // running some process
    console.log('Job processing...');

    console.log(`Job completed...`);
    this.setState(new CompletedState());
  }

  public override abort(): void {
    // do some actions to abort initialing job
    console.log(`Job aborted`);
    this.setState(new AbortedState());
  }
}

// Concrete state
class InProgressState extends JobState {
  public override init(): void {
    throw new Error('Running job cannot be initialized');
  }

  public override run(): void {
    throw new Error('Job is already running');
  }

  public override abort(): void {
    // run abort actions, close db connections and so on
    console.log(`Job aborted`);

    this.setState(new AbortedState());
  }
}

// Concrete state
class CompletedState extends JobState {
  public override init(): void {
    throw new Error('Completed job cannot be initialized');
  }

  public override run(): void {
    throw new Error('Completed job cannot be run');
  }

  public override abort(): void {
    throw new Error('Completed job cannot be aborted');
  }
}

// Concrete state
class AbortedState extends JobState {
  public override init(): void {
    throw new Error('Aborted job cannot be initialized');
  }

  public override run(): void {
    throw new Error('Aborted job cannot be run');
  }

  public override abort(): void {
    throw new Error('Job is already aborted');
  }
}

// 
const job = new Job(new PendingState());
job.init();
job.run();

// in some case
job.abort();
