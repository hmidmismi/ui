'use client';
import { ark } from '@ark-ui/react/factory';
import type { ComponentProps } from 'react';
import { createSlotRecipeContext } from '../../styled-system/jsx';
import { table } from '../../styled-system/recipes';

const { withProvider, withContext } = createSlotRecipeContext(table);

export type RootProps = ComponentProps<typeof Root>;
export const Root = withProvider(ark.table, 'root');
export const Body = withContext(ark.tbody, 'body');
export const Caption = withContext(ark.caption, 'caption');
export const Cell = withContext(ark.td, 'cell');
export const Foot = withContext(ark.tfoot, 'foot');
export const Head = withContext(ark.thead, 'head');
export const Header = withContext(ark.th, 'header');
export const Row = withContext(ark.tr, 'row');
/** A header's sort button: the header text as a button, aligned with the cells under it. */
export const Sort = withContext(ark.button, 'sort');
/** The arrow in a header's sort button. Points up; set `data-active` on the sorted column and `data-descending` for the reverse order. */
export const SortMark = withContext(ark.span, 'sortMark');
