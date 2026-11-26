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
    if (this.status !== JobStatus.IN_PROGRESS) throw new Error(`Can not abort not in progress job`);

    // run abort actions, close db connections and so on
    console.log(`Job aborted`);

    this.status = JobStatus.ABORTED;
  }
}

const job = new Job();
job.init();
job.run();

// in some case when job completed
job.abort();
