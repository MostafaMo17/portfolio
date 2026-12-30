import { booleanAttribute, Component, computed, input, numberAttribute } from '@angular/core';

/** Text whose letters drop into place one after the other, and hop under the pointer. */
@Component({
  selector: 'app-letter-drop',
  host: {
    '[class.is-gradient]': 'gradient()',
    '[style.--letters]': 'text().length',
  },
  // Assistive technology reads the text once, as a whole, instead of letter by letter.
  template: `
    <span class="visually-hidden">{{ text() }}</span>
    <span aria-hidden="true">
      @for (word of words(); track $index) {
        @if (!$first) {
          &ngsp;
        }
        <span class="word">
          @for (letter of word; track letter.index) {
            <span
              class="letter"
              [style.--index]="letter.index"
              [style.--order]="letter.index + startAt()"
              >{{ letter.character }}</span
            >
          }
        </span>
      }
    </span>
  `,
  styleUrl: './letter-drop.scss',
})
export class LetterDrop {
  readonly text = input.required<string>();
  /** How many letters come before this text, so several pieces can form one sequence. */
  readonly startAt = input(0, { transform: numberAttribute });
  /** Colours the letters from the primary to the secondary brand colour. */
  readonly gradient = input(false, { transform: booleanAttribute });

  /** Grouped by word so that a line can only break between words. */
  protected readonly words = computed(() => {
    let index = 0;
    return this.text()
      .split(' ')
      .map((word) => {
        const letters = [...word].map((character) => ({ character, index: index++ }));
        index++;
        return letters;
      });
  });
}
