/**
 * Resources Component Index - Phase 3 Component Exports
 * Centralized export point for all resource management components
 * 
 * @description Complete Phase 3 component suite including:
 * - ResourceTable: Professional data table with sorting, pagination, and selection
 * - AdvancedFilters: Multi-criteria filtering with real-time application
 * - BulkOperations: Batch resource management with contextual actions
 * - ExportDialog: Data export functionality with multiple formats
 */

// Core resource management components
export { ResourceTable } from './ResourceTable';
export { AdvancedFilters } from './AdvancedFilters';
export { BulkOperations } from './BulkOperations';
export { ExportDialog } from './ExportDialog';

// Type exports for external consumption
export type { FilterState } from './AdvancedFilters';

// Re-export resource data types for convenience
export type { CloudResource, CloudResourceSpecs } from '@/data/mockResources';

// Component exports with default exports as well
export { default as ResourceTableDefault } from './ResourceTable';
export { default as AdvancedFiltersDefault } from './AdvancedFilters';
export { default as BulkOperationsDefault } from './BulkOperations';
export { default as ExportDialogDefault } from './ExportDialog';