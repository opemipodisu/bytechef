/*
 * Copyright 2025 ByteChef
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      https://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

package com.bytechef.component.definition.datastream;

<<<<<<< HEAD:sdks/backend/java/component-api/src/main/java/com/bytechef/component/definition/datastream/ItemProcessor.java
import com.bytechef.component.definition.ClusterElementContext;
import com.bytechef.component.definition.ClusterElementDefinition.ClusterElementType;
import com.bytechef.component.definition.Parameters;
import java.util.Map;
=======
import com.bytechef.platform.configuration.facade.WorkflowNodeParameterFacade;
import com.bytechef.platform.configuration.facade.WorkflowNodeScriptFacade;
import java.lang.annotation.ElementType;
import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;
import java.lang.annotation.Target;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
>>>>>>> upstream/master:server/libs/platform/platform-configuration/platform-configuration-graphql/src/test/java/com/bytechef/platform/configuration/web/graphql/config/PlatformConfigurationGraphQlConfigurationSharedMocks.java

/**
 * @author Ivica Cardic
 */
<<<<<<< HEAD:sdks/backend/java/component-api/src/main/java/com/bytechef/component/definition/datastream/ItemProcessor.java
public interface ItemProcessor<I, O> extends ItemStream {

    ClusterElementType PROCESSOR = new ClusterElementType("PROCESSOR", "processor", "Processor");

    Map<String, I> process(
        Map<String, O> item, Parameters inputParameters, Parameters connectionParameters, ClusterElementContext context)

        throws Exception;
=======
@Target(ElementType.TYPE)
@Retention(RetentionPolicy.RUNTIME)
@MockitoBean(types = {
    WorkflowNodeParameterFacade.class,
    WorkflowNodeScriptFacade.class
})
public @interface PlatformConfigurationGraphQlConfigurationSharedMocks {
>>>>>>> upstream/master:server/libs/platform/platform-configuration/platform-configuration-graphql/src/test/java/com/bytechef/platform/configuration/web/graphql/config/PlatformConfigurationGraphQlConfigurationSharedMocks.java
}
