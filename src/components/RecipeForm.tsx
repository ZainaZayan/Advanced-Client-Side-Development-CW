import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { CATEGORIES, DIFFICULTIES } from '../types/recipe'
import type { RecipeDto } from '../types/recipeDto'
import { recipeSchema, toRecipeDto, type RecipeFormValues } from '../utils/recipeForm'
import SelectField from './SelectField'
import TextAreaField from './TextAreaField'
import TextField from './TextField'

interface RecipeFormProps {
  defaultValues: RecipeFormValues
  onSubmit: (dto: RecipeDto) => Promise<void>
  submitLabel: string
  cancelTo: string // the page to go back to
}

// the same form for adding and editing. each Controller joins one box to react hook form
function RecipeForm({ defaultValues, onSubmit, submitLabel, cancelTo }: RecipeFormProps) {
  // setError would also turn the button off, so they couldnt press save again
  const [saveError, setSaveError] = useState('')
  const {
    control,
    handleSubmit,
    formState: { isSubmitting, isValid },
  } = useForm<RecipeFormValues>({
    resolver: zodResolver(recipeSchema), // checks the boxes with our zod rules
    mode: 'onTouched', // show an error only after the user leaves the box
    defaultValues,
  })

  // only runs when every box is fine
  async function save(values: RecipeFormValues) {
    setSaveError('')
    try {
      await onSubmit(toRecipeDto(values))
    } catch (error) {
      setSaveError(error instanceof Error ? error.message : 'Something went wrong.')
    }
  }

  return (
    <form className="index-card p-4" onSubmit={handleSubmit(save)} noValidate>
      <Controller
        name="title"
        control={control}
        render={({ field, fieldState }) => (
          <TextField
            id="title"
            label="Title"
            value={field.value}
            error={fieldState.error?.message ?? ''}
            onChange={field.onChange}
            onBlur={field.onBlur}
          />
        )}
      />
      <Controller
        name="description"
        control={control}
        render={({ field, fieldState }) => (
          <TextAreaField
            id="description"
            label="Description"
            rows={2}
            value={field.value}
            error={fieldState.error?.message ?? ''}
            onChange={field.onChange}
            onBlur={field.onBlur}
          />
        )}
      />
      <div className="row">
        <div className="col-sm-6">
          <Controller
            name="category"
            control={control}
            render={({ field, fieldState }) => (
              <SelectField
                id="category"
                label="Category"
                options={CATEGORIES}
                placeholder="Choose a category"
                value={field.value}
                error={fieldState.error?.message ?? ''}
                onChange={field.onChange}
                onBlur={field.onBlur}
              />
            )}
          />
        </div>
        <div className="col-sm-6">
          <Controller
            name="difficulty"
            control={control}
            render={({ field, fieldState }) => (
              <SelectField
                id="difficulty"
                label="Difficulty"
                options={DIFFICULTIES}
                placeholder="Choose a difficulty"
                value={field.value}
                error={fieldState.error?.message ?? ''}
                onChange={field.onChange}
                onBlur={field.onBlur}
              />
            )}
          />
        </div>
      </div>
      <div className="row">
        <div className="col-sm-4">
          <Controller
            name="prepMinutes"
            control={control}
            render={({ field, fieldState }) => (
              <TextField
                id="prep-minutes"
                label="Preparation time in minutes"
                type="number"
                value={field.value}
                error={fieldState.error?.message ?? ''}
                onChange={field.onChange}
                onBlur={field.onBlur}
              />
            )}
          />
        </div>
        <div className="col-sm-4">
          <Controller
            name="cookMinutes"
            control={control}
            render={({ field, fieldState }) => (
              <TextField
                id="cook-minutes"
                label="Cooking time in minutes"
                type="number"
                value={field.value}
                error={fieldState.error?.message ?? ''}
                onChange={field.onChange}
                onBlur={field.onBlur}
              />
            )}
          />
        </div>
        <div className="col-sm-4">
          <Controller
            name="servings"
            control={control}
            render={({ field, fieldState }) => (
              <TextField
                id="servings"
                label="Servings"
                type="number"
                value={field.value}
                error={fieldState.error?.message ?? ''}
                onChange={field.onChange}
                onBlur={field.onBlur}
              />
            )}
          />
        </div>
      </div>
      <Controller
        name="ingredients"
        control={control}
        render={({ field, fieldState }) => (
          <TextAreaField
            id="ingredients"
            label="Ingredients, one on each line"
            rows={6}
            value={field.value}
            error={fieldState.error?.message ?? ''}
            onChange={field.onChange}
            onBlur={field.onBlur}
          />
        )}
      />
      <Controller
        name="steps"
        control={control}
        render={({ field, fieldState }) => (
          <TextAreaField
            id="steps"
            label="Method, one step on each line"
            rows={6}
            value={field.value}
            error={fieldState.error?.message ?? ''}
            onChange={field.onChange}
            onBlur={field.onBlur}
          />
        )}
      />
      {saveError && (
        <p className="alert alert-danger" role="alert">
          {saveError}
        </p>
      )}
      {!isValid && <p>Fill in every box correctly to turn on the button.</p>}
      <div className="d-flex align-items-center gap-3">
        <button type="submit" className="btn btn-primary" disabled={!isValid || isSubmitting}>
          {isSubmitting ? 'Saving…' : submitLabel}
        </button>
        <Link to={cancelTo}>Cancel</Link>
      </div>
    </form>
  )
}

export default RecipeForm
