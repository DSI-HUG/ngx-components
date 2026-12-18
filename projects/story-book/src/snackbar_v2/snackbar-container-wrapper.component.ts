import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { NgxErrorSnackbar, NgxInfoSnackbar, NgxSnackbarAction, NgxSnackbarContainerComponent, NgxSuccessSnackbar, NgxWarnSnackbar, SnackbarService, type SnackbarSeverity } from '@hug/ngx-snackbar';

@Component({
    selector: 'storybook-snackbar-container-wrapper',
    imports: [
        NgxSnackbarContainerComponent,
        MatButtonModule,
    ],
    providers: [
        SnackbarService,
    ],

    templateUrl: './snackbar-container-wrapper.component.html',
    styleUrl: './snackbar-container-wrapper.component.scss',
})
export class StorybookSnackbarContainerWrapperComponent {
    private readonly snackbarService = inject(SnackbarService);

    protected addSnackbar(severity: SnackbarSeverity): void {
        switch (severity) {
            case 'info':
                this.snackbarService.add(new NgxInfoSnackbar(
                    'Message sent',
                    '',
                    new NgxSnackbarAction(
                        'Revert',
                        () => {
                            alert('Revert has been clicked');
                        },
                    ),
                    4000,
                ));
                break;
            case 'success':
                this.snackbarService.add(new NgxSuccessSnackbar(
                    'Message sent',
                    '',
                    new NgxSnackbarAction(
                        'Revert',
                        () => {
                            alert('Revert has been clicked');
                        },
                    ),
                    4000,
                ));
                break;
            case 'warning':
                this.snackbarService.add(new NgxWarnSnackbar(
                    'Message sent',
                    'A snackbar added from Storybook. with some more text just to see what happens when I do that',
                    new NgxSnackbarAction(
                        'Revert',
                        () => {
                            alert('Revert has been clicked');
                        },
                    ),
                ));
                break;
            case 'error':
                this.snackbarService.add(new NgxErrorSnackbar(
                    'Message sent',
                    '',
                    new NgxSnackbarAction(
                        'Open ticket',
                        () => {
                            alert('Open ticket has been clicked');
                        },
                    ),
                ));
                break;
            default:
                throw new Error('Unknown severity');
        }
    }
}
