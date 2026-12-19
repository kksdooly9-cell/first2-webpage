import { supabase } from './supabase.js';

const table = () => supabase.from('study_items');
async function unwrap(request) {
  const { data, error } = await request;
  if (error) throw error;
  return data;
}

export const getItems = () => unwrap(table().select('*').order('created_at', { ascending: false }));
export const getItem = (id) => unwrap(table().select('*').eq('id', id).maybeSingle());
export const createItem = (values, userId) => unwrap(table().insert({ ...values, user_id: userId }).select().single());
export const updateItem = (id, values) => unwrap(table().update({ ...values, updated_at: new Date().toISOString() }).eq('id', id).select().single());
export const deleteItem = (id) => unwrap(table().delete().eq('id', id).select('id').single());
