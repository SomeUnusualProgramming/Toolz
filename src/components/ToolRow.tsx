import type { SearchItem } from '../core/search';
import ToolPreview from './ToolPreview';

export default function ToolRow({ item }: { item: SearchItem }) {
  return (
    <li class="row">
      <a href={item.href}>
        <ToolPreview id={item.id} category={item.category} compact />
        <span class="row-name">{item.name}</span>
        <span class="row-sum">{item.summary}</span>
      </a>
    </li>
  );
}
