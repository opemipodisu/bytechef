import useWorkflowDataStore from '@/pages/platform/workflow-editor/stores/useWorkflowDataStore';
<<<<<<< HEAD
import useWorkflowNodeDetailsPanelStore from '@/pages/platform/workflow-editor/stores/useWorkflowNodeDetailsPanelStore';
import useWorkflowTestChatStore from '@/pages/platform/workflow-editor/stores/useWorkflowTestChatStore';
import {useCopilotStore} from '@/shared/components/copilot/stores/useCopilotStore';
import {CANVAS_BACKGROUND_COLOR, MINIMAP_MASK_COLOR, MINIMAP_NODE_COLOR} from '@/shared/constants';
=======
import {CANVAS_BACKGROUND_COLOR} from '@/shared/constants';
>>>>>>> upstream/master
import {
    ComponentDefinitionBasic,
    TaskDispatcherDefinitionBasic,
    Workflow,
} from '@/shared/middleware/platform/configuration';
<<<<<<< HEAD
import {ClickedDefinitionType} from '@/shared/types';
import {Background, BackgroundVariant, Controls, MiniMap, ReactFlow, useReactFlow} from '@xyflow/react';
import {DragEventHandler, useCallback, useEffect, useMemo} from 'react';
import {twMerge} from 'tailwind-merge';
=======
import {Background, BackgroundVariant, ControlButton, Controls, ReactFlow} from '@xyflow/react';
import {ArrowDownIcon, ArrowRightIcon, BrushCleaningIcon} from 'lucide-react';
>>>>>>> upstream/master
import {useShallow} from 'zustand/react/shallow';

import useWorkflowEditorCanvas from '../hooks/useWorkflowEditorCanvas';
import useLayoutDirectionStore from '../stores/useLayoutDirectionStore';

type ConditionalWorkflowEditorPropsType =
    | {
          readOnlyWorkflow?: Workflow;
          parentId?: never;
          parentType?: never;
      }
    | {
          readOnlyWorkflow?: never;
      };

type WorkflowEditorPropsType = {
    componentDefinitions: ComponentDefinitionBasic[];
    customCanvasWidth?: number;
    invalidateWorkflowQueries: () => void;
    projectLeftSidebarOpen?: boolean;
    taskDispatcherDefinitions: TaskDispatcherDefinitionBasic[];
};

const WorkflowEditor = ({
    componentDefinitions,
    customCanvasWidth,
    invalidateWorkflowQueries,
    projectLeftSidebarOpen,
    readOnlyWorkflow,
    taskDispatcherDefinitions,
}: WorkflowEditorPropsType & ConditionalWorkflowEditorPropsType) => {
    const {edges, nodes, onEdgesChange} = useWorkflowDataStore(
        useShallow((state) => ({
            edges: state.edges,
            nodes: state.nodes,
            onEdgesChange: state.onEdgesChange,
        }))
    );
<<<<<<< HEAD
    const copilotPanelOpen = useCopilotStore((state) => state.copilotPanelOpen);
    const dataPillPanelOpen = useDataPillPanelStore((state) => state.dataPillPanelOpen);
    const rightSidebarOpen = useRightSidebarStore((state) => state.rightSidebarOpen);
    const workflowNodeDetailsPanelOpen = useWorkflowNodeDetailsPanelStore(
        (state) => state.workflowNodeDetailsPanelOpen
    );
    const workflowTestChatPanelOpen = useWorkflowTestChatStore((state) => state.workflowTestChatPanelOpen);

    const {setViewport} = useReactFlow();

    const [handleDropOnPlaceholderNode, handleDropOnWorkflowEdge, handleDropOnTriggerNode] = useHandleDrop({
        invalidateWorkflowQueries,
        taskDispatcherDefinitions,
    });

    const nodeTypes = useMemo(
        () => ({
            aiAgentNode: AiAgentNode,
            placeholder: PlaceholderNode,
            readonly: ReadOnlyNode,
            readonlyPlaceholder: ReadOnlyPlaceholderNode,
            taskDispatcherBottomGhostNode: TaskDispatcherBottomGhostNode,
            taskDispatcherLeftGhostNode: TaskDispatcherLeftGhostNode,
            taskDispatcherTopGhostNode: TaskDispatcherTopGhostNode,
            workflow: WorkflowNode,
        }),
        []
=======
    const {layoutDirection, setLayoutDirection} = useLayoutDirectionStore(
        useShallow((state) => ({
            layoutDirection: state.layoutDirection,
            setLayoutDirection: state.setLayoutDirection,
        }))
>>>>>>> upstream/master
    );

    const {
        edgeTypes,
        handleNodeDragStart,
        handleNodeDragStop,
        handleNodesChange,
        handleResetLayout,
        nodeTypes,
        onDragOver,
        onDrop,
    } = useWorkflowEditorCanvas({
        componentDefinitions,
        customCanvasWidth,
        invalidateWorkflowQueries,
        projectLeftSidebarOpen,
        readOnlyWorkflow,
        taskDispatcherDefinitions,
    });

    return (
        <div className="flex h-full flex-1 flex-col rounded-lg bg-background">
            <ReactFlow
                edgeTypes={edgeTypes}
                edges={edges}
                maxZoom={1.5}
                minZoom={0.001}
                nodeTypes={nodeTypes}
                nodes={nodes}
                nodesConnectable={false}
                nodesDraggable
                onDragOver={onDragOver}
                onDrop={onDrop}
                onEdgesChange={onEdgesChange}
                onNodeDragStart={handleNodeDragStart}
                onNodeDragStop={handleNodeDragStop}
                onNodesChange={handleNodesChange}
                panOnDrag
                panOnScroll
                proOptions={{hideAttribution: true}}
                zoomOnDoubleClick={false}
                zoomOnScroll={false}
            >
                {!readOnlyWorkflow && (
                    <MiniMap
                        className={twMerge('mb-3 mr-16', rightSidebarOpen && 'absolute right-minimap-placement')}
                        maskColor={MINIMAP_MASK_COLOR}
                        nodeBorderRadius={24}
                        nodeColor={MINIMAP_NODE_COLOR}
                    />
                )}

                <Background color={CANVAS_BACKGROUND_COLOR} size={2} variant={BackgroundVariant.Dots} />

                <Controls
                    className="m-2 mb-3 rounded-md border border-stroke-neutral-secondary bg-background"
                    fitViewOptions={{duration: 500, minZoom: 0.2}}
                    showInteractive={false}
                >
                    <ControlButton
                        onClick={() => setLayoutDirection(layoutDirection === 'TB' ? 'LR' : 'TB')}
                        title={layoutDirection === 'TB' ? 'Switch to horizontal layout' : 'Switch to vertical layout'}
                    >
                        {layoutDirection === 'TB' ? (
                            <ArrowRightIcon className="size-3" />
                        ) : (
                            <ArrowDownIcon className="size-3" />
                        )}
                    </ControlButton>

                    <ControlButton onClick={handleResetLayout} title="Reset layout">
                        <BrushCleaningIcon className="size-3" />
                    </ControlButton>
                </Controls>
            </ReactFlow>
        </div>
    );
};

export default WorkflowEditor;
