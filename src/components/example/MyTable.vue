<template>
    <table class="my-table">
        <thead>
            <tr>
                <!-- <th>编号</th>
                <th>图片</th>
                <th>名称</th>
                <th width="100px">标签</th> -->

                <slot name="head"></slot>
            </tr>
        </thead>
        <tbody>
            <tr v-for="(e, i) in data" :key="e.id">
                <!-- <td>{{ 101 + i }}</td>
                <td><img :src="e.picture" /></td>
                <td>{{ e.name }}</td>
                <td>
                    <MyTag v-model="e.tag"></MyTag>
                </td> -->
                <!-- 利用slot作用域的方式把数据传递给父组件 -->
                <slot name="body" :e="e" :i="i"></slot>
            </tr>
        </tbody>
    </table>

</template>

<script>
// import MyTag from './MyTag.vue';
export default {
    components: {
        // MyTag
    },
    props: {
        data: Array
    }
}
</script>

<style lang="less" scoped>
.my-table {
    width: 100%;
    border-spacing: 0;

    img {
        width: 100px;
        height: 100px;
        object-fit: contain;
        vertical-align: middle;
    }

    th {
        background: #f5f5f5;
        border-bottom: 2px solid #069;
    }

    td {
        border-bottom: 1px dashed #ccc;
    }

    td,
    th {
        text-align: center;
        padding: 10px;
        transition: all .5s;

        &.red {
            color: red;
        }
    }

    .none {
        height: 100px;
        line-height: 100px;
        color: #999;
    }
}
</style>