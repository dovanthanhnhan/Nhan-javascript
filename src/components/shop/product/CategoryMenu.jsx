import Button from "@/components/common/Button";

export default function CategoryMenu({ categories, params, setParams }) {
    return (
        <div className="max-w-md mx-auto bg-white shadow-md rounded-2xl p-6">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">
                Danh mục
            </h2>

            <div className="flex flex-wrap gap-3">
                {categories.map((cat) => (
                    <Button key={cat.cat_id} params={params} setParams={setParams} category_name={cat.cat_name}>
                        {cat.cat_name}
                    </Button>
                ))}
            </div>
        </div>
    );
}
