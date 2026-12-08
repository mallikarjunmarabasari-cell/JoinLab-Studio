import { useState } from 'react'
import {
    ChevronDown,
    ChevronRight,
    Circle,
    Network,
} from 'lucide-react'

import './QueryPlanPanel.css'

const NODE_EXPLANATIONS = {
    Limit: 'Restricts the number of rows returned by its child operation.',
    'Seq Scan':
        'Reads rows sequentially from a table. This can be appropriate for small tables or when many rows are needed.',
    'Index Scan':
        'Uses an index to locate matching rows and retrieves the corresponding table data.',
    'Index Only Scan':
        'Uses index data to satisfy the query without requiring ordinary table-row retrieval where visibility permits.',
    'Bitmap Heap Scan':
        'Uses a bitmap of matching row locations to retrieve table rows efficiently.',
    'Bitmap Index Scan':
        'Uses an index to identify matching row locations for a bitmap scan.',
    'Nested Loop':
        'For each row from the outer input, searches the inner input for matching rows.',
    'Hash Join':
        'Builds a hash table from one input and probes it using rows from the other input.',
    'Merge Join':
        'Joins two inputs using their ordered join keys.',
    Sort:
        'Sorts rows according to the requested sort keys.',
    Aggregate:
        'Computes aggregate values such as COUNT, SUM, AVG, MIN or MAX.',
    'Hash Aggregate':
        'Groups rows using a hash-based aggregation strategy.',
    Hash: 'Builds the hash table used by a hash-based operation.',
    Materialize:
        'Stores the output of a child operation temporarily so it can be read again.',
    Gather:
        'Collects rows produced by parallel workers.',
    'Gather Merge':
        'Combines sorted output from parallel workers while preserving order.',
}

const NODE_USAGE = {
    Limit: 'Reads rows from its child operation and stops requesting rows once the required number of rows has been produced.',
    'Seq Scan': 'Reads table rows sequentially. If a Filter is present, it determines which rows are emitted.',
    'Index Scan': 'Uses an index to locate matching rows, then retrieves the corresponding table rows.',
    'Index Only Scan': 'Attempts to return requested data directly from an index, avoiding ordinary heap retrieval when visibility information permits.',
    'Bitmap Heap Scan': 'Retrieves table rows using a bitmap of matching tuple locations, typically grouping access by heap page.',
    'Bitmap Index Scan': 'Uses an index to identify tuple locations for a bitmap-based table scan.',
    'Nested Loop': 'Uses its first child as the outer input and evaluates its second child for rows from the outer input.',
    'Hash Join': 'Builds a hash table from one input and probes it with rows from the other input to find matching join keys.',
    'Merge Join': 'Combines two inputs using their ordered join keys.',
    Sort: 'Sorts rows from its child according to the specified Sort Key.',
    'Incremental Sort': 'Sorts groups of rows incrementally when its input is already ordered by a prefix of the required sort keys.',
    Aggregate: 'Computes aggregate results. Its Strategy property indicates how aggregation is performed.',
    'Hash Aggregate': 'Groups rows using a hash-based aggregation strategy.',
    Materialize: 'Stores its child operation output temporarily so that it can be read again without repeating the underlying operation.',
    Hash: 'Builds a hash table from its child input, typically for a Hash Join.',
    Gather: 'Collects rows produced by parallel workers.',
    'Gather Merge': 'Combines sorted output from parallel workers while maintaining ordering.',
}

const PROPERTY_EXPLANATIONS = {
    'Relation Name': 'The table or relation accessed by this operation.',
    Alias: 'The SQL alias used for the relation.',
    'Index Name': 'The index selected by PostgreSQL.',
    'Index Cond': 'The condition used to search the index.',
    Filter: 'A condition applied to rows after they are obtained by this operation.',
    'Recheck Cond': 'A condition checked again against candidate rows from a bitmap scan.',
    'Hash Cond': 'The equality or matching condition used by a Hash Join.',
    'Merge Cond': 'The join condition used by a Merge Join.',
    'Join Filter': 'An additional condition evaluated at the join operation.',
    'Sort Key': 'The expressions used to order rows.',
    'Group Key': 'The expressions used to form groups during aggregation.',
    'Parent Relationship': 'Describes this node’s role as an input to its parent operation.',
    Strategy: 'The aggregation strategy chosen by PostgreSQL.',
    'Partial Mode': 'Indicates whether aggregation is performed in partial or final mode.',
    'Workers Planned': 'The number of parallel workers planned.',
    'Workers Launched': 'The number of parallel workers actually launched, when execution statistics are available.',
    'Parallel Aware': 'Indicates whether the operation can participate in parallel execution.',
    'Async Capable': 'Indicates whether the operation supports asynchronous execution.',
}

const DETAIL_FIELDS = [
    'Relation Name',
    'Alias',
    'Index Name',
    'Join Type',
    'Strategy',
    'Partial Mode',
    'Parent Relationship',
    'Subplan Name',
    'Filter',
    'Index Cond',
    'Recheck Cond',
    'Hash Cond',
    'Merge Cond',
    'Join Filter',
    'Sort Key',
    'Group Key',
    'Output',
    'Workers Planned',
    'Workers Launched',
    'Parallel Aware',
    'Async Capable',
]

function formatValue(value) {
    if (Array.isArray(value) || (value && typeof value === 'object')) {
        return JSON.stringify(value, null, 2)
    }

    return String(value)
}

function formatNumber(value) {
    if (typeof value !== 'number') return '—'

    return value.toLocaleString(undefined, {
        maximumFractionDigits: 2,
    })
}

function formatMilliseconds(value) {
    return typeof value === 'number'
        ? `${formatNumber(value)} ms`
        : '—'
}

function getTotalActualRows(node) {
    const rows = node['Actual Rows']
    const loops = node['Actual Loops']

    if (typeof rows !== 'number' || typeof loops !== 'number') {
        return null
    }

    return rows * loops
}

function getNodeUsage(node) {
    const children = Array.isArray(node.Plans) ? node.Plans : []
    const childTypes = children.map(
        (child) => child['Node Type'] || 'child operation'
    )

    const nodeType = node['Node Type']

    if (nodeType === 'Limit' && childTypes.length) {
        return `Consumes rows from ${childTypes[0]} and can stop requesting rows when its output limit is reached.`
    }

    if (nodeType === 'Nested Loop' && childTypes.length >= 2) {
        return `Uses ${childTypes[0]} as its outer input and ${childTypes[1]} as its inner input. The inner operation is evaluated for rows from the outer input.`
    }

    if (nodeType === 'Hash Join' && childTypes.length >= 2) {
        return `Combines ${childTypes[0]} and ${childTypes[1]} using a hash-based join strategy.`
    }

    if (nodeType === 'Merge Join' && childTypes.length >= 2) {
        return `Combines ${childTypes[0]} and ${childTypes[1]} using their ordered join keys.`
    }

    return NODE_USAGE[nodeType] ||
        'PostgreSQL uses this operation as part of the execution plan. Inspect its properties and child operations for more detail.'
}

function findNodeAtPath(root, path) {
    return path.reduce(
        (node, index) => node?.Plans?.[index] ?? null,
        root
    ) ?? root
}

function PlanTreeNode({
    node,
    path,
    selectedPath,
    onSelect,
    isAnalyzed = false,
    depth = 0,
}) {
    const children = Array.isArray(node.Plans) ? node.Plans : []
    const hasChildren = children.length > 0
    const [expanded, setExpanded] = useState(depth < 2)

    const currentPath = path.join('.')
    const activePath = selectedPath.join('.')
    const isSelected = currentPath === activePath

    const relation =
        node['Relation Name'] ||
        node['Index Name'] ||
        node['Join Type'] ||
        ''

    return (
        <div className="query-plan-tree-item">
            <div className="query-plan-tree-row">
                <button
                    type="button"
                    className="query-plan-tree-toggle"
                    disabled={!hasChildren}
                    aria-label={expanded ? 'Collapse node' : 'Expand node'}
                    aria-expanded={hasChildren ? expanded : undefined}
                    onClick={() => setExpanded((value) => !value)}
                >
                    {hasChildren ? (
                        expanded ? (
                            <ChevronDown size={15} />
                        ) : (
                            <ChevronRight size={15} />
                        )
                    ) : (
                        <Circle size={7} />
                    )}
                </button>

                <button
                    type="button"
                    className={`query-plan-tree-node ${isSelected ? 'is-selected' : ''
                        }`}
                    onClick={() => onSelect(path)}
                    aria-pressed={isSelected}
                >
                    <span className="query-plan-node-name">
                        {node['Node Type'] || 'Unknown node'}
                    </span>

                    {relation && (
                        <span className="query-plan-node-relation">
                            {relation}
                        </span>
                    )}

                    <span className="query-plan-node-cost">
                        Cost {formatNumber(node['Total Cost'])}
                    </span>

                    <span className="query-plan-node-rows">
                        {formatNumber(node['Plan Rows'])} rows
                    </span>
                    {isAnalyzed && typeof node['Actual Rows'] === 'number' && (
                        <span className="query-plan-node-actual">
                            Actual {formatNumber(node['Actual Rows'])}/loop
                        </span>
                    )}
                </button>
            </div>

            {hasChildren && expanded && (
                <div className="query-plan-tree-children">
                    {children.map((child, index) => (
                        <PlanTreeNode
                            key={`${currentPath}-${index}`}
                            node={child}
                            path={[...path, index]}
                            selectedPath={selectedPath}
                            onSelect={onSelect}
                            isAnalyzed={isAnalyzed}
                            depth={depth + 1}
                        />
                    ))}
                </div>
            )}
        </div>
    )
}

function QueryPlanInspector({ node, mode }) {
    const details = DETAIL_FIELDS.filter(
        (field) => node[field] !== undefined && node[field] !== null
    )

    return (
        <aside className="query-plan-inspector">
            <div className="query-plan-inspector-heading">
                <span>SELECTED OPERATION</span>
                <h3>{node['Node Type'] || 'Unknown node'}</h3>
                <p>
                    {NODE_EXPLANATIONS[node['Node Type']] ||
                        'This is a PostgreSQL execution-plan operation. Inspect its properties and child operations to understand its role.'}
                </p>
            </div>

            <div className="query-plan-learning-note">
                <strong>How PostgreSQL uses it</strong>
                <p>{getNodeUsage(node)}</p>
            </div>

            <div className="query-plan-metrics">
                <div>
                    <span>Startup cost</span>
                    <strong>{formatNumber(node['Startup Cost'])}</strong>
                </div>

                <div>
                    <span>Total cost</span>
                    <strong>{formatNumber(node['Total Cost'])}</strong>
                </div>

                <div>
                    <span>Estimated rows</span>
                    <strong>{formatNumber(node['Plan Rows'])}</strong>
                </div>

                <div>
                    <span>Plan width</span>
                    <strong>
                        {node['Plan Width'] ?? '—'}
                        {node['Plan Width'] !== undefined ? ' bytes' : ''}
                    </strong>
                </div>
                {mode === 'analyze' && (
                    <>
                        <div>
                            <span>Actual rows / loop</span>
                            <strong>{formatNumber(node['Actual Rows'])}</strong>
                        </div>

                        <div>
                            <span>Actual loops</span>
                            <strong>{formatNumber(node['Actual Loops'])}</strong>
                        </div>

                        <div>
                            <span>Total actual rows</span>
                            <strong>{formatNumber(getTotalActualRows(node))}</strong>
                        </div>

                        <div>
                            <span>Actual startup / loop</span>
                            <strong>
                                {formatMilliseconds(node['Actual Startup Time'])}
                            </strong>
                        </div>

                        <div>
                            <span>Actual total / loop</span>
                            <strong>
                                {formatMilliseconds(node['Actual Total Time'])}
                            </strong>
                        </div>
                    </>
                )}
            </div>

            {mode === 'analyze' && (
                <p className="query-plan-actual-note">
                    Actual rows and node timings are per-loop averages. Total actual
                    rows multiplies the average row count by the number of loops.
                    Actual timings are measured in milliseconds.
                </p>
            )}

            <details className="query-plan-metric-guide">
                <summary>How to read these estimates</summary>

                <div>
                    <p>
                        <strong>Startup cost:</strong> Estimated cost before this
                        operation can return its first row.
                    </p>

                    <p>
                        <strong>Total cost:</strong> Estimated cost assuming the
                        operation runs to completion.
                    </p>

                    <p>
                        <strong>Estimated rows:</strong> Number of output rows
                        PostgreSQL expects from this operation.
                    </p>

                    <p>
                        <strong>Plan width:</strong> Estimated average output row
                        size in bytes.
                    </p>

                    <small>
                        Costs are planner units, not milliseconds. Row counts are
                        estimates, not actual execution counts.
                    </small>
                </div>
            </details>

            <div className="query-plan-properties">
                <h4>Operation properties</h4>

                {details.length === 0 ? (
                    <p className="query-plan-muted">
                        No additional properties available.
                    </p>
                ) : (
                    details.map((field) => (
                        <div className="query-plan-property" key={field}>
                            <span>{field}</span>
                            {PROPERTY_EXPLANATIONS[field] && (
                                <small className="query-plan-property-help">
                                    {PROPERTY_EXPLANATIONS[field]}
                                </small>
                            )}
                            <pre>{formatValue(node[field])}</pre>
                        </div>
                    ))
                )}
            </div>
        </aside>
    )
}

export default function QueryPlanPanel({
    plan,
    mode = 'estimate',
    summary = null,
}) {
    const [selectedPath, setSelectedPath] = useState([])

    const selectedNode = findNodeAtPath(plan, selectedPath)

    if (!plan || !plan['Node Type']) {
        return (
            <div className="query-plan-empty">
                No valid execution plan is available.
            </div>
        )
    }

    return (
        <div className="query-plan-panel">
            <div className="query-plan-heading">
                <div>
                    <span className="query-plan-eyebrow">
                        {mode === 'analyze'
                            ? 'ACTUAL EXECUTION'
                            : 'POSTGRESQL EXECUTION'}
                    </span>

                    <h3>
                        {mode === 'analyze'
                            ? 'Analyzed Execution Plan'
                            : 'Execution Plan'}
                    </h3>

                    <p>
                        {mode === 'analyze'
                            ? 'Compare planner estimates with actual execution measurements.'
                            : 'Select an operation to inspect its estimated metrics and properties.'}
                    </p>
                </div>

                <Network size={21} aria-hidden="true" />
            </div>

            {mode === 'analyze' && (
                <div className="query-plan-summary">
                    <div className="query-plan-summary-item">
                        <span>Planning Time</span>
                        <strong>
                            {formatMilliseconds(summary?.planningTimeMs)}
                        </strong>
                    </div>

                    <div className="query-plan-summary-item">
                        <span>Execution Time</span>
                        <strong>
                            {formatMilliseconds(summary?.executionTimeMs)}
                        </strong>
                    </div>
                </div>
            )}

            <div className="query-plan-layout">
                <section className="query-plan-tree-panel">
                    <h4>Plan tree</h4>

                    <div className="query-plan-tree">
                        <PlanTreeNode
                            node={plan}
                            path={[]}
                            selectedPath={selectedPath}
                            onSelect={setSelectedPath}
                            isAnalyzed={mode === 'analyze'}
                        />
                    </div>
                </section>

                <QueryPlanInspector
                    node={selectedNode}
                    mode={mode}
                />
            </div>
        </div>
    )
}