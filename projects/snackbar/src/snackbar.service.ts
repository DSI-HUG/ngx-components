import { Injectable, signal } from '@angular/core';

export type SnackbarSeverity = 'info' | 'success' | 'warning' | 'error';

export class NgxSnackbarAction {
    public readonly name: string;
    public readonly execute: () => void;

    public constructor(
        name: string,
        action: () => void,
    ) {
        this.name = name;
        this.execute = action;
    }
}

abstract class BaseSnackbar {
    public readonly title: string;
    public readonly body: string | undefined;
    public readonly action: NgxSnackbarAction | undefined;
    public readonly uuid: string;

    public readonly abstract severity: SnackbarSeverity;

    public constructor(
        title: string,
        body?: string,
        action?: NgxSnackbarAction,
    ) {
        this.uuid = crypto.randomUUID();
        this.title = title;
        this.body = body;
        this.action = action;
    }

    public is(uuid: string): boolean {
        return this.uuid === uuid;
    }
}

export class NgxInfoSnackbar extends BaseSnackbar {
    public readonly severity = 'info';
    public readonly duration: number;

    public constructor(
        title: string,
        body?: string,
        action?: NgxSnackbarAction,
        duration?: number,
    ) {
        super(title, body, action);
        this.duration = duration || 3000;
    }
}

export class NgxSuccessSnackbar extends BaseSnackbar {
    public readonly severity = 'success';
    public readonly duration: number;

    public constructor(
        title: string,
        body?: string,
        action?: NgxSnackbarAction,
        duration?: number,
    ) {
        super(title, body, action);
        this.duration = duration || 3000;
    }
}

export class NgxWarnSnackbar extends BaseSnackbar {
    public readonly severity = 'warning';
}

export class NgxErrorSnackbar extends BaseSnackbar {
    public readonly severity = 'error';
}

export type Snackbar = NgxInfoSnackbar | NgxSuccessSnackbar | NgxWarnSnackbar | NgxErrorSnackbar;

@Injectable({
    providedIn: 'root',
})
export class SnackbarService {
    public readonly snackbars = signal<readonly Snackbar[]>([]);

    public add(snackbar: Snackbar): void {
        this.snackbars.update(snackbars => [...snackbars, snackbar]);
    }

    public remove(uuid: string): void {
        this.snackbars.update(snackbars => snackbars.filter(snackbar => !snackbar.is(uuid)));
    }

    public reset(): void {
        this.snackbars.set([]);
    }
}
