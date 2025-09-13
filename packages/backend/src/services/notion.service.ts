import { Client } from '@notionhq/client';
import { notionConfig } from '../config/notion.config';

export class NotionService {
  private notion: Client;

  constructor() {
    this.notion = new Client({
      auth: notionConfig.apiKey
    });
  }

  async createTournamentPage(tournament: any) {
    try {
      return await this.notion.pages.create({
        parent: {
          database_id: notionConfig.databaseId
        },
        properties: {
          Name: {
            title: [
              {
                text: {
                  content: tournament.name
                }
              }
            ]
          },
          Sport: {
            rich_text: [
              {
                text: {
                  content: tournament.sport
                }
              }
            ]
          },
          Status: {
            select: {
              name: tournament.status
            }
          },
          Date: {
            date: {
              start: tournament.startDate
            }
          }
        }
      });
    } catch (error) {
      console.error('Error creating Notion page:', error);
      throw error;
    }
  }

  async updateTournamentPage(pageId: string, updates: any) {
    try {
      return await this.notion.pages.update({
        page_id: pageId,
        properties: updates
      });
    } catch (error) {
      console.error('Error updating Notion page:', error);
      throw error;
    }
  }
}