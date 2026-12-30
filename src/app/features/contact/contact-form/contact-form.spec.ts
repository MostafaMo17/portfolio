import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Formspree } from '@core/services/formspree';
import { Toast } from '@core/services/toast';
import { ContactForm } from './contact-form';

describe('ContactForm', () => {
  const send = vi.fn();
  let fixture: ComponentFixture<ContactForm>;
  let element: HTMLElement;
  let toast: Toast;

  const field = (id: string) => element.querySelector<HTMLInputElement>(`#contact-${id}`)!;

  function fill(values: Record<string, string>): void {
    for (const [id, value] of Object.entries(values)) {
      field(id).value = value;
      field(id).dispatchEvent(new Event('input'));
    }
  }

  async function submitForm(): Promise<void> {
    element.querySelector('form')!.dispatchEvent(new Event('submit', { cancelable: true }));
    await fixture.whenStable();
  }

  beforeEach(async () => {
    send.mockReset().mockResolvedValue(undefined);
    TestBed.configureTestingModule({ providers: [{ provide: Formspree, useValue: { send } }] });
    fixture = TestBed.createComponent(ContactForm);
    element = fixture.nativeElement;
    toast = TestBed.inject(Toast);
    await fixture.whenStable();
  });

  it('sends the message with the chosen inquiry type, then clears the form', async () => {
    element.querySelectorAll<HTMLButtonElement>('.inquiry-pill')[1].click();
    fill({ name: 'Sara', email: 'sara@example.com', message: 'Hello' });
    await submitForm();

    expect(send).toHaveBeenCalledWith('contact', {
      inquiry_type: 'Freelance Project',
      name: 'Sara',
      email: 'sara@example.com',
      message: 'Hello',
    });
    expect(field('name').value).toBe('');
    expect(toast.message()?.type).toBe('success');
  });

  it('keeps what was typed and says so when sending fails', async () => {
    send.mockRejectedValue(new Error('offline'));
    fill({ name: 'Sara', email: 'sara@example.com', message: 'Hello' });
    await submitForm();

    expect(field('message').value).toBe('Hello');
    expect(toast.message()?.type).toBe('error');
  });

  it('does not send an invalid form', async () => {
    fill({ name: 'Sara', email: 'not-an-email', message: 'Hello' });
    await submitForm();

    expect(send).not.toHaveBeenCalled();
    expect(toast.message()?.type).toBe('error');
  });
});
