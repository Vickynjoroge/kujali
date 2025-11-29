import { FunctionHandler } from '@iote/cqrs';
import { AddNoteToBudgetCommand } from "./add-note.command";

//Result interface for the command
export interface AddNoteToBudgetResult {
    success: boolean;
    message: string;
}
//Handles adding a note to a budget(CQRS command handler)
export class AddNoteToBudgetHandler extends FunctionHandler
<
    AddNoteToBudgetCommand, 
    AddNoteToBudgetResult
> {
    async execute(
        command: AddNoteToBudgetCommand,
        toolkit: any
    ): Promise<AddNoteToBudgetResult> {
        const { getRepository } = toolkit;
        const repo = getRepository('budgets');

        //Validate input
        if (!command.noteContent || command.noteContent.trim() === '') {
            return { success: false, message: 'Note content cannot be empty'};
        }
        //Add note to repository
        await repo.addNote({
            budgetId: command.budgetId,
            note: command.noteContent,
            createdBy: command.createdBy,
            createdAt: command.createdAt,
        });
        // Return success result
        return {success: true, message: 'Note added successfully'}
    }
} 