export enum JobStatus {
  PENDING = 'pending',
  INIT = 'init',
  IN_PROGRESS = 'in-progress',
  COMPLETED = 'completed',
  ABORTED = 'aborted',
}

export class Job {
  private status: JobStatus = JobStatus.PENDING;

  public init(): void {
    if (this.status !== JobStatus.PENDING) throw new Error(`Can not initialize not pending job`);

    // init actions
    console.log(`Job initiation processing...`);

    this.status = JobStatus.INIT;

  }

  public run(): void {
    if (this.status !== JobStatus.INIT) throw new Error(`Can not run not inialized job`);
    this.status = JobStatus.IN_PROGRESS;

    // running some process
    console.log('Job processing...');

    this.status = JobStatus.COMPLETED;

    console.log(`Job completed...`);
  }

  public abort(): void {
    switch(this.status) {
      case JobStatus.PENDING:
        // do some actions to abort pending job
        console.log(`Job aborted from status ${this.status}`);
        this.status = JobStatus.ABORTED;
        return;
      case JobStatus.INIT:
        // do some actions to abort pending job
        console.log(`Job aborted from status ${this.status}`);
        this.status = JobStatus.ABORTED;
        return;
      case JobStatus.IN_PROGRESS:
        // abort in progress job
        console.log(`Job aborted from status ${this.status}`);
        this.status = JobStatus.ABORTED;
        return;
      default:
        throw new Error(`Can not abort that already aborted or completed job`)
    }
  }
}

const job = new Job();
job.init();
job.run();

// in some case when job completed
job.abort();
