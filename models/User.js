// models/User.js
// Supabase helper functions for the 'users' table

import { supabase } from '../lib/supabaseClient';
import bcrypt from 'bcryptjs';

/**
 * Create a new user
 * @param {string} username
 * @param {string} email
 * @param {string} password - plain text password
 * @returns {object} { user, error }
 */
export async function createUser({ username, email, password }) {
  const hashedPassword = await bcrypt.hash(password, 10);

  const { data, error } = await supabase
    .from('users')
    .insert([{ username, email, password: hashedPassword }])
    .select()
    .single();

  return { user: data, error };
}

/**
 * Get user by ID
 * @param {string} id - user UUID
 * @returns {object} { user, error }
 */
export async function getUserById(id) {
  const { data, error } = await supabase
    .from('users')
    .select('id, username, email, created_at')
    .eq('id', id)
    .single();

  return { user: data, error };
}

/**
 * Get user by email
 * @param {string} email
 * @returns {object} { user, error }
 */
export async function getUserByEmail(email) {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('email', email)
    .single();

  return { user: data, error };
}

/**
 * Verify password
 * @param {string} password - plain text
 * @param {string} hashedPassword - from DB
 * @returns {boolean}
 */
export async function verifyPassword(password, hashedPassword) {
  return bcrypt.compare(password, hashedPassword);
} 