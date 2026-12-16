import type { Browser } from 'webdriverio';
import { BaseScreen } from '../../../../shared/mobile/base-screen.js';

export class RatingScreen extends BaseScreen {
  constructor(driver: Browser) {
    super(driver, 'RatingScreen');
  }

  private get feedbackInput(): string {
    return this.byContentDesc('rating-feedback-input');
  }

  private get submitRatingButton(): string {
    return this.byContentDesc('submit-rating-button');
  }

  async submitRating(stars: number, feedback: string): Promise<void> {
    await this.tap(this.byContentDesc(`rating-star-${stars}`));
    await this.type(this.feedbackInput, feedback);
    await this.tap(this.submitRatingButton);
  }
}
