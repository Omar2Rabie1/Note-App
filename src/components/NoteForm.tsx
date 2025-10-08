import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

const NoteSchema = z.object({
	title: z.string().min(5, 'Title is required').max(50, 'Max 50 chars'),
	content: z.string().min(10, 'Content is too small').max(300, 'Max 300 chars'),
});

type NoteFormValues = z.infer<typeof NoteSchema>;

export default function NoteForm({
	mode,
	defaultValues,
	onSubmit,
	onCancel,
}: {
	mode: 'create' | 'edit';
	defaultValues?: Partial<NoteFormValues>;
	onSubmit: (values: NoteFormValues) => void | Promise<void>;
	onCancel: () => void;
}) {
	const {
		register,
		handleSubmit,
		formState: { errors, isSubmitting },
	} = useForm<NoteFormValues>({
		resolver: zodResolver(NoteSchema),
		defaultValues: {
			title: defaultValues?.title || '',
			content: defaultValues?.content || '',
		},
	});

	return (
		<form
		className="flex flex-col gap-6"
		onSubmit={handleSubmit(onSubmit)}
	 >
		{/* Title part */}
		<div className="flex flex-col gap-1">
		  <label className="text-gray-700 font-medium">Title</label>
		  <input
			 type="text"
			 placeholder="Enter title"
			 {...register('title')}
			 className={`border rounded-xl px-4 py-2 text-gray-800 placeholder-gray-400 outline-none transition
				focus:ring-2 focus:ring-blue-500 focus:border-blue-500
				${errors.title ? 'border-red-500' : 'border-gray-300'}
			 `}
		  />
		  {errors.title && (
			 <span className="text-red-500 text-sm">{errors.title.message}</span>
		  )}
		</div>
	 
		{/* Content part */}
		<div className="flex flex-col gap-1">
		  <label className="text-gray-700 font-medium">Content</label>
		  <textarea
			 rows={5}
			 placeholder="Write your note..."
			 {...register('content')}
			 className={`border rounded-xl px-4 py-2 text-gray-800 placeholder-gray-400 outline-none resize-none transition
				focus:ring-2 focus:ring-blue-500 focus:border-blue-500
				${errors.content ? 'border-red-500' : 'border-gray-300'}
			 `}
		  />
		  {errors.content && (
			 <span className="text-red-500 text-sm">{errors.content.message}</span>
		  )}
		</div>
	 
		{/* Actions */}
		<div className="flex justify-end gap-3 mt-2">
		  <button
			 type="submit"
			 disabled={isSubmitting}
			 className={`px-5 py-2 cursor-pointer rounded-xl font-medium text-white transition
				${isSubmitting
				  ? 'bg-gray-400 cursor-not-allowed'
				  : 'bg-blue-600 hover:bg-blue-700 active:scale-95'}
			 `}
		  >
			 {isSubmitting
				? mode === 'create'
				  ? 'Creating…'
				  : 'Updating…'
				: mode === 'create'
				? 'Create'
				: 'Update'}
		  </button>
	 
		  <button
			 type="button"
			 onClick={onCancel}
			 disabled={isSubmitting}
			 className={`px-5 py-2 rounded-xl cursor-pointer font-medium border transition
				${isSubmitting
				  ? 'text-gray-400 border-gray-300 cursor-not-allowed'
				  : 'text-gray-700 border-gray-300 hover:bg-gray-100 active:scale-95'}
			 `}
		  >
			 Cancel
		  </button>
		</div>
	 </form>
	 );
}


